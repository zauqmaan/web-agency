Add-Type -AssemblyName System.Drawing

function New-PlainGradient {
    param(
        [string]$Path, [int]$Width, [int]$Height,
        [System.Drawing.Color]$ColorA, [System.Drawing.Color]$ColorB
    )
    $bmp = New-Object System.Drawing.Bitmap($Width, $Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias

    $rect = New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $ColorA, $ColorB, 45)
    $g.FillRectangle($brush, $rect)

    $sheen = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(16, 255, 255, 255))
    $g.FillEllipse($sheen, [int](-$Width*0.15), [int](-$Height*0.35), [int]($Width*0.8), [int]($Height*0.8))
    $sheen2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(12, 0, 0, 0))
    $g.FillEllipse($sheen2, [int]($Width*0.55), [int]($Height*0.55), [int]($Width*0.7), [int]($Height*0.7))

    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Wrote $Path"
}

function New-LabeledGradient {
    param(
        [string]$Path, [int]$Width, [int]$Height,
        [string]$Label, [string]$Sub,
        [System.Drawing.Color]$ColorA, [System.Drawing.Color]$ColorB,
        [System.Drawing.Color]$TextColor
    )
    $bmp = New-Object System.Drawing.Bitmap($Width, $Height)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

    $rect = New-Object System.Drawing.Rectangle(0, 0, $Width, $Height)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, $ColorA, $ColorB, 45)
    $g.FillRectangle($brush, $rect)

    $sheen = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(16, 255, 255, 255))
    $g.FillEllipse($sheen, [int](-$Width*0.15), [int](-$Height*0.35), [int]($Width*0.8), [int]($Height*0.8))

    # Only safe for tiles that are never horizontally split/composited (e.g.
    # gallery tiles) — a before/after slider pair splices two images at a
    # draggable x position, and centred text in both halves reads as spliced
    # garbage at the midpoint. See salon-before/after in git history.
    $fontLabel = New-Object System.Drawing.Font("Segoe UI", [int]($Height/14), [System.Drawing.FontStyle]::Bold)
    $fontSub = New-Object System.Drawing.Font("Segoe UI", [int]($Height/28), [System.Drawing.FontStyle]::Regular)
    $textBrush = New-Object System.Drawing.SolidBrush($TextColor)

    $sf = New-Object System.Drawing.StringFormat
    $sf.Alignment = [System.Drawing.StringAlignment]::Center
    $sf.LineAlignment = [System.Drawing.StringAlignment]::Center

    $labelRect = New-Object System.Drawing.RectangleF(0, [float]($Height*0.42), $Width, [float]($Height*0.16))
    $g.DrawString($Label, $fontLabel, $textBrush, $labelRect, $sf)

    if ($Sub) {
        $subRect = New-Object System.Drawing.RectangleF(0, [float]($Height*0.58), $Width, [float]($Height*0.12))
        $g.DrawString($Sub, $fontSub, $textBrush, $subRect, $sf)
    }

    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $g.Dispose()
    $bmp.Dispose()
    Write-Output "Wrote $Path"
}
