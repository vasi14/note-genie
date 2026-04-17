$dir = "assets"
$src = "$dir\icon_128.png"
Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Image]::FromFile("$PSScriptRoot\$src")
$b16 = New-Object System.Drawing.Bitmap($img, 16, 16)
$b16.Save("$PSScriptRoot\$dir\icon_16.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b16.Dispose()
$b48 = New-Object System.Drawing.Bitmap($img, 48, 48)
$b48.Save("$PSScriptRoot\$dir\icon_48.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b48.Dispose()
$b128 = New-Object System.Drawing.Bitmap($img, 128, 128)
$b128.Save("$PSScriptRoot\$dir\icon_128_temp.png", [System.Drawing.Imaging.ImageFormat]::Png)
$b128.Dispose()
$img.Dispose()
Move-Item -Path "$PSScriptRoot\$dir\icon_128_temp.png" -Destination "$PSScriptRoot\$src" -Force

