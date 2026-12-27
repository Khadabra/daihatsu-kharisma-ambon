$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $PSScriptRoot
$dist = Join-Path $root 'dist'
if (-not (Test-Path $dist)) {
    New-Item -ItemType Directory -Path $dist | Out-Null
}

function New-WpZip {
    param(
        [string]$SourceDir,
        [string]$ZipPath,
        [string]$RootFolderName
    )
    if (Test-Path $ZipPath) {
        Remove-Item $ZipPath -Force
    }

    $zip = [System.IO.Compression.ZipFile]::Open($ZipPath, [System.IO.Compression.ZipArchiveMode]::Create)
    try {
        $files = Get-ChildItem -Path $SourceDir -Recurse -File
        $baseLen = $SourceDir.TrimEnd('\', '/').Length + 1
        foreach ($file in $files) {
            $rel = $file.FullName.Substring($baseLen).Replace('\', '/')
            $entryName = "$RootFolderName/$rel"
            [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
                $zip,
                $file.FullName,
                $entryName,
                [System.IO.Compression.CompressionLevel]::Optimal
            ) | Out-Null
        }
    } finally {
        $zip.Dispose()
    }
    Write-Output "Created $ZipPath"
}

New-WpZip -SourceDir (Join-Path $root 'plugins\kharisma-core') -ZipPath (Join-Path $dist 'kharisma-core.zip') -RootFolderName 'kharisma-core'
New-WpZip -SourceDir (Join-Path $root 'themes\kharisma-dealer') -ZipPath (Join-Path $dist 'kharisma-dealer.zip') -RootFolderName 'kharisma-dealer'
