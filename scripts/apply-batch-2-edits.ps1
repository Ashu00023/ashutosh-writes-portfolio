param(
    [string]$EditsPath = (Join-Path $HOME 'Downloads\Batch 2 VS Code edits.md'),
    [string]$RepoRoot = (Split-Path -Parent $PSScriptRoot),
    [int]$StartEdit = 32,
    [int]$EndEdit = 89
)

$ErrorActionPreference = 'Stop'

function Get-CodeBlock {
    param(
        [string[]]$Lines,
        [int]$LabelIndex,
        [int]$EndIndex
    )

    $start = $LabelIndex + 1
    while ($start -lt $EndIndex -and [string]::IsNullOrWhiteSpace($Lines[$start])) {
        $start++
    }

    if ($start -ge $EndIndex -or $Lines[$start] -ne '```') {
        throw "Expected a fenced code block after line $($LabelIndex + 1)."
    }

    $end = $start + 1
    while ($end -lt $EndIndex -and $Lines[$end] -ne '```') {
        $end++
    }

    if ($end -ge $EndIndex) {
        throw "Unterminated code block after line $($LabelIndex + 1)."
    }

    if ($end -eq $start + 1) {
        return ''
    }

    return ($Lines[($start + 1)..($end - 1)] -join "`n")
}

function Get-LiteralCount {
    param(
        [string]$Text,
        [string]$Value
    )

    if ([string]::IsNullOrEmpty($Value)) {
        throw 'Empty Find or Replace strings are not supported.'
    }

    $count = 0
    $offset = 0
    while ($true) {
        $index = $Text.IndexOf($Value, $offset, [StringComparison]::Ordinal)
        if ($index -lt 0) {
            break
        }

        $count++
        $offset = $index + $Value.Length
    }

    return $count
}

if (-not (Test-Path -LiteralPath $EditsPath -PathType Leaf)) {
    throw "Edits document not found: $EditsPath"
}

$document = [IO.File]::ReadAllText($EditsPath)
$lines = [regex]::Split($document, "\r\n|\n|\r")
$edits = @()
$currentFile = $null

for ($i = 0; $i -lt $lines.Length; $i++) {
    if ($lines[$i] -match '^## File: `([^`]+)`') {
        $currentFile = $Matches[1]
        continue
    }

    if ($lines[$i] -notmatch '^\*\*(\d+)\.\*\*(?: Press \*\*Replace All\*\* \((\d+) matches\))?') {
        continue
    }

    $number = [int]$Matches[1]
    if ($number -gt $EndEdit) {
        break
    }
    if ($number -lt $StartEdit) {
        continue
    }
    if (-not $currentFile) {
        throw "Edit $number has no target file heading."
    }

    $expected = 1
    if ($Matches[2]) {
        $expected = [int]$Matches[2]
    }

    $blockEnd = $i + 1
    while ($blockEnd -lt $lines.Length -and
        $lines[$blockEnd] -notmatch '^\*\*\d+\.\*\*' -and
        $lines[$blockEnd] -notmatch '^## File:') {
        $blockEnd++
    }

    $findLabel = -1
    $replaceLabel = -1
    $emptyReplace = $false
    for ($j = $i + 1; $j -lt $blockEnd; $j++) {
        if ($lines[$j] -ceq 'Find') {
            $findLabel = $j
        }
        elseif ($lines[$j] -match '^Replace(?: with)?$') {
            $replaceLabel = $j
        }
        elseif ($lines[$j] -ceq 'Replace with nothing: leave the Replace box empty.') {
            $emptyReplace = $true
        }
    }

    if ($findLabel -lt 0 -or ($replaceLabel -lt 0 -and -not $emptyReplace)) {
        throw "Edit $number is missing a Find or Replace block."
    }

    $findText = Get-CodeBlock -Lines $lines -LabelIndex $findLabel -EndIndex $blockEnd
    $replaceText = ''
    if (-not $emptyReplace) {
        $replaceText = Get-CodeBlock -Lines $lines -LabelIndex $replaceLabel -EndIndex $blockEnd
    }
    $edits += [pscustomobject]@{
        Number   = $number
        File     = $currentFile
        Expected = $expected
        Find     = $findText
        Replace  = $replaceText
    }
}

if ($EndEdit -lt $StartEdit -or $edits.Count -ne ($EndEdit - $StartEdit + 1)) {
    throw "Expected to parse edits $StartEdit-$EndEdit, but parsed $($edits.Count)."
}

$files = @{}
foreach ($edit in $edits) {
    if (-not $files.ContainsKey($edit.File)) {
        $path = Join-Path $RepoRoot $edit.File
        if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
            throw "Target file not found: $path"
        }

        $bytes = [IO.File]::ReadAllBytes($path)
        $encoding = New-Object System.Text.UTF8Encoding($false)
        if ($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF) {
            $encoding = New-Object System.Text.UTF8Encoding($true)
        }
        elseif ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFF -and $bytes[1] -eq 0xFE) {
            $encoding = [Text.Encoding]::Unicode
        }
        elseif ($bytes.Length -ge 2 -and $bytes[0] -eq 0xFE -and $bytes[1] -eq 0xFF) {
            $encoding = [Text.Encoding]::BigEndianUnicode
        }

        $text = [IO.File]::ReadAllText($path)
        $newline = "`n"
        if ($text.Contains("`r`n")) {
            $newline = "`r`n"
        }
        elseif ($text.Contains("`r")) {
            $newline = "`r"
        }

        $files[$edit.File] = [pscustomobject]@{
            Path     = $path
            Text     = $text
            Newline  = $newline
            Encoding = $encoding
            Changed  = $false
        }
    }
}

$mismatches = @()
foreach ($edit in $edits) {
    $file = $files[$edit.File]
    $find = $edit.Find.Replace("`n", $file.Newline)
    $replace = $edit.Replace.Replace("`n", $file.Newline)
    $findCount = Get-LiteralCount -Text $file.Text -Value $find
    $replaceCount = 0
    if (-not [string]::IsNullOrEmpty($replace)) {
        $replaceCount = Get-LiteralCount -Text $file.Text -Value $replace
    }
    $findInsideReplace = -1
    if (-not [string]::IsNullOrEmpty($replace)) {
        $findInsideReplace = $replace.IndexOf($find, [StringComparison]::Ordinal)
    }

    if ($findCount -eq $edit.Expected -and
        $findInsideReplace -ge 0 -and
        $replace.LastIndexOf($find, [StringComparison]::Ordinal) -eq $findInsideReplace -and
        $replaceCount -ge $edit.Expected) {
        $edit | Add-Member -NotePropertyName Status -NotePropertyValue 'already applied'
        $findIndex = $findInsideReplace
        $prefix = $replace.Substring(0, $findIndex)
        $suffix = $replace.Substring($findIndex + $find.Length)
        if ($prefix.Length -gt 0 -and $suffix.Length -eq 0) {
            $duplicateInsertion = $prefix + $prefix + $find
            while ((Get-LiteralCount -Text $file.Text -Value $duplicateInsertion) -gt 0) {
                $file.Text = $file.Text.Replace($duplicateInsertion, $prefix + $find)
                $file.Changed = $true
            }
        }
    }
    elseif ($findCount -eq $edit.Expected) {
        $edit | Add-Member -NotePropertyName Status -NotePropertyValue 'pending'
        $file.Text = $file.Text.Replace($find, $replace)
        $file.Changed = $true
    }
    elseif ($findCount -eq 0 -and
        ([string]::IsNullOrEmpty($replace) -or $replaceCount -ge $edit.Expected)) {
        $edit | Add-Member -NotePropertyName Status -NotePropertyValue 'already applied'
    }
    else {
        $edit | Add-Member -NotePropertyName Status -NotePropertyValue 'mismatch'
        $mismatches += $edit.Number
    }
}

if ($mismatches.Count -gt 0) {
    Write-Error "Preflight failed; no files changed. Edit numbers: $($mismatches -join ', ')"
    exit 1
}

foreach ($file in $files.Values) {
    if ($file.Changed) {
        [IO.File]::WriteAllText($file.Path, $file.Text, $file.Encoding)
    }
}

$alreadyApplied = @($edits | Where-Object { $_.Status -eq 'already applied' } | ForEach-Object { $_.Number })
$applied = @($edits | Where-Object { $_.Status -eq 'pending' } | ForEach-Object { $_.Number })
Write-Output "Applied edits: $($applied -join ', ')"
Write-Output "Already applied: $($alreadyApplied -join ', ')"
