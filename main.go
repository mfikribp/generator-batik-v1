package main

import (
	"fmt"
	"image"
	"image/color"
	"image/jpeg"
	"image/png"
	"log"
	"math"
	"math/cmplx"
	"net/http"
	"strconv"
	"sync"
)

// ============================================================
// CONFIGURATION & DEFAULTS
// ============================================================

const (
	defaultWidth  = 600
	defaultHeight = 600
	defaultIter   = 300
	defaultReal   = -0.7
	defaultImag   = 0.27015
	boundary      = 4.0
	coordRange    = 1.85
	aaLevel       = 2 // Anti-aliasing super-sampling level
)

// ============================================================
// JULIA SET CORE ALGORITHM
// ============================================================

func juliaIterationsSmooth(px, py float64, c complex128, maxIter int) float64 {
	z := complex(px, py)
	for i := 0; i < maxIter; i++ {
		z = z*z + c
		absZ := cmplx.Abs(z)
		if absZ > boundary {
			return float64(i) + 1.0 - math.Log(math.Log(absZ))/math.Log(2.0)
		}
	}
	return float64(maxIter)
}

func juliaIterations(px, py float64, c complex128, maxIter int) int {
	z := complex(px, py)
	for i := 0; i < maxIter; i++ {
		z = z*z + c
		if cmplx.Abs(z) > boundary {
			return i
		}
	}
	return maxIter
}

// ============================================================
// COLORING WITH MULTIPLE PALETTES
// ============================================================

// mapColorPalette converts an iteration count to RGB using various palettes
func mapColorPalette(iter float64, maxIter int, paletteID string) color.RGBA {
	t := iter / float64(maxIter)
	t = math.Max(0, math.Min(1, t)) // Clamp to [0,1]

	switch paletteID {
	case "batik": // Original Batik palette
		return colorBatik(t, iter == float64(maxIter))
	case "warm": // Warm sunset tones
		return colorWarm(t, iter == float64(maxIter))
	case "cool": // Cool ocean tones
		return colorCool(t, iter == float64(maxIter))
	case "vibrant": // Vibrant neon
		return colorVibrant(t, iter == float64(maxIter))
	case "pastel": // Soft pastel
		return colorPastel(t, iter == float64(maxIter))
	case "monochrome": // B&W gradient
		return colorMonochrome(t, iter == float64(maxIter))
	default:
		return colorBatik(t, iter == float64(maxIter))
	}
}

// colorBatik - Original batik-inspired palette
func colorBatik(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 10, G: 12, B: 40, A: 255}
	}
	r := uint8(255 * math.Pow(math.Abs(math.Sin(math.Pi*t*3.0+0.0)), 0.7))
	g := uint8(255 * math.Pow(math.Abs(math.Sin(math.Pi*t*3.0+1.0)), 1.5))
	b := uint8(255 * math.Pow(math.Abs(math.Sin(math.Pi*t*3.0+2.0)), 0.5))

	if t < 0.33 {
		r = clampUint8(int(r) + 40)
		g = clampUint8(int(g) + 20)
	} else if t < 0.66 {
		r = clampUint8(int(r) + 80)
		g = clampUint8(int(g) + 60)
		b = clampUint8(int(b) / 2)
	} else {
		b = clampUint8(int(b) + 60)
	}
	return color.RGBA{R: r, G: g, B: b, A: 255}
}

// colorWarm - Warm gradient (red -> yellow -> white)
func colorWarm(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 25, G: 15, B: 5, A: 255}
	}
	r := uint8(clampInt(int(255*math.Pow(t, 0.5)), 0, 255))
	g := uint8(clampInt(int(255*math.Pow(t*0.8, 1.2)), 0, 255))
	b := uint8(clampInt(int(255*t*0.3), 0, 255))
	return color.RGBA{R: r, G: g, B: b, A: 255}
}

// colorCool - Cool gradient (dark blue -> cyan -> white)
func colorCool(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 10, G: 20, B: 40, A: 255}
	}
	r := uint8(clampInt(int(255*t*0.6), 0, 255))
	g := uint8(clampInt(int(255*math.Pow(t, 0.8)), 0, 255))
	b := uint8(clampInt(int(255*math.Pow(t, 0.4)), 0, 255))
	return color.RGBA{R: r, G: g, B: b, A: 255}
}

// colorVibrant - Vibrant neon palette
func colorVibrant(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 5, G: 5, B: 10, A: 255}
	}
	r := uint8(255 * math.Abs(math.Sin(math.Pi*t*2.5)))
	g := uint8(255 * math.Abs(math.Cos(math.Pi*t*2.5+1)))
	b := uint8(255 * math.Abs(math.Sin(math.Pi*t*2.5+2)))
	return color.RGBA{R: r, G: g, B: b, A: 255}
}

// colorPastel - Soft pastel tones
func colorPastel(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 200, G: 190, B: 180, A: 255}
	}
	r := uint8(200 + 55*math.Sin(math.Pi*t*2))
	g := uint8(180 + 75*math.Sin(math.Pi*t*2+1))
	b := uint8(190 + 65*math.Sin(math.Pi*t*2+2))
	return color.RGBA{R: r, G: g, B: b, A: 255}
}

// colorMonochrome - B&W gradient
func colorMonochrome(t float64, isInterior bool) color.RGBA {
	if isInterior {
		return color.RGBA{R: 0, G: 0, B: 0, A: 255}
	}
	v := uint8(255 * t)
	return color.RGBA{R: v, G: v, B: v, A: 255}
}

func clampUint8(v int) uint8 {
	if v < 0 {
		return 0
	}
	if v > 255 {
		return 255
	}
	return uint8(v)
}

// ============================================================
// IMAGE GENERATION WITH ANTI-ALIASING
// ============================================================

// generateJulia renders a Julia set fractal with anti-aliasing via super-sampling
func generateJulia(width, height, maxIter int, c complex128, paletteID string) *image.RGBA {
	img := image.NewRGBA(image.Rect(0, 0, width, height))

	var wg sync.WaitGroup

	// Process each row in a separate goroutine
	for y := 0; y < height; y++ {
		wg.Add(1)
		go func(row int) {
			defer wg.Done()
			for x := 0; x < width; x++ {
				var sumR, sumG, sumB, sumA float64

				// Super-sampling: sample multiple points per pixel
				for sampleY := 0; sampleY < aaLevel; sampleY++ {
					for sampleX := 0; sampleX < aaLevel; sampleX++ {
						// Sub-pixel offset
						offsetX := (float64(sampleX) + 0.5) / float64(aaLevel)
						offsetY := (float64(sampleY) + 0.5) / float64(aaLevel)

						// Map pixel to complex plane
						px := (float64(x)+offsetX)/float64(width)*2*coordRange - coordRange
						py := (float64(row)+offsetY)/float64(height)*2*coordRange - coordRange

						// Get smooth iteration count
						iter := juliaIterationsSmooth(px, py, c, maxIter)
						col := mapColorPalette(iter, maxIter, paletteID)

						sumR += float64(col.R)
						sumG += float64(col.G)
						sumB += float64(col.B)
						sumA += float64(col.A)
					}
				}

				// Average the samples
				samples := float64(aaLevel * aaLevel)
				avgCol := color.RGBA{
					R: uint8(sumR / samples),
					G: uint8(sumG / samples),
					B: uint8(sumB / samples),
					A: uint8(sumA / samples),
				}

				img.SetRGBA(x, row, avgCol)
			}
		}(y)
	}

	wg.Wait()
	return img
}

// ============================================================
// TRANSFORMATIONS (Batik symmetry / mirroring)
// ============================================================

// mirrorHorizontal creates a horizontally mirrored copy of the image.
func mirrorHorizontal(src *image.RGBA) *image.RGBA {
	bounds := src.Bounds()
	w, h := bounds.Max.X, bounds.Max.Y
	dst := image.NewRGBA(bounds)

	var wg sync.WaitGroup
	for y := 0; y < h; y++ {
		wg.Add(1)
		go func(row int) {
			defer wg.Done()
			for x := 0; x < w; x++ {
				srcPixel := src.RGBAAt(x, row)
				dst.SetRGBA(w-1-x, row, srcPixel)
			}
		}(y)
	}
	wg.Wait()
	return dst
}

// rotateImage rotates the image by degrees (0, 90, 180, 270).
func rotateImage(src *image.RGBA, degrees int) *image.RGBA {
	bounds := src.Bounds()
	w, h := bounds.Max.X, bounds.Max.Y

	switch degrees % 360 {
	case 90:
		dst := image.NewRGBA(image.Rect(0, 0, h, w))
		for y := 0; y < h; y++ {
			for x := 0; x < w; x++ {
				dst.SetRGBA(h-1-y, x, src.RGBAAt(x, y))
			}
		}
		return dst
	case 180:
		dst := image.NewRGBA(bounds)
		for y := 0; y < h; y++ {
			for x := 0; x < w; x++ {
				dst.SetRGBA(w-1-x, h-1-y, src.RGBAAt(x, y))
			}
		}
		return dst
	case 270:
		dst := image.NewRGBA(image.Rect(0, 0, h, w))
		for y := 0; y < h; y++ {
			for x := 0; x < w; x++ {
				dst.SetRGBA(y, w-1-x, src.RGBAAt(x, y))
			}
		}
		return dst
	default: // 0 degrees
		return src
	}
}

// ============================================================
// INPUT VALIDATION HELPERS
// ============================================================

func parseIntParam(r *http.Request, key string, def int) (int, error) {
	val := r.URL.Query().Get(key)
	if val == "" {
		return def, nil
	}
	n, err := strconv.Atoi(val)
	if err != nil {
		return def, fmt.Errorf("parameter '%s' harus bertipe integer", key)
	}
	return n, nil
}

func parseFloatParam(r *http.Request, key string, def float64) (float64, error) {
	val := r.URL.Query().Get(key)
	if val == "" {
		return def, nil
	}
	f, err := strconv.ParseFloat(val, 64)
	if err != nil {
		return def, fmt.Errorf("parameter '%s' harus bertipe float", key)
	}
	return f, nil
}

func clampInt(v, min, max int) int {
	if v < min {
		return min
	}
	if v > max {
		return max
	}
	return v
}

// ============================================================
// HTTP HANDLER
// ============================================================

func generateHandler(w http.ResponseWriter, r *http.Request) {
	log.Printf("[REQUEST] %s %s from %s", r.Method, r.URL.String(), r.RemoteAddr)

	// --- Parse & validate parameters ---
	width, err := parseIntParam(r, "w", defaultWidth)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	height, err := parseIntParam(r, "h", defaultHeight)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	maxIter, err := parseIntParam(r, "iter", defaultIter)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	realC, err := parseFloatParam(r, "r", defaultReal)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	imagC, err := parseFloatParam(r, "i", defaultImag)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	mirrorStr := r.URL.Query().Get("mirror")
	rotateStr := r.URL.Query().Get("rotate")
	paletteID := r.URL.Query().Get("palette")
	formatStr := r.URL.Query().Get("format")

	// Defaults
	if paletteID == "" {
		paletteID = "batik"
	}
	if formatStr == "" {
		formatStr = "png"
	}

	// --- Clamp values to sane ranges ---
	width = clampInt(width, 50, 2000)
	height = clampInt(height, 50, 2000)
	maxIter = clampInt(maxIter, 10, 1000)

	rotate, _ := strconv.Atoi(rotateStr)

	log.Printf("[PARAMS] w=%d h=%d iter=%d r=%.6f i=%.6f palette=%s format=%s",
		width, height, maxIter, realC, imagC, paletteID, formatStr)

	// --- Render ---
	c := complex(realC, imagC)
	img := generateJulia(width, height, maxIter, c, paletteID)

	// --- Apply transformations ---
	if mirrorStr == "true" || mirrorStr == "1" {
		img = mirrorHorizontal(img)
	}
	if rotate != 0 {
		img = rotateImage(img, rotate)
	}

	// --- Encode & respond ---
	switch formatStr {
	case "jpeg":
		w.Header().Set("Content-Type", "image/jpeg")
		if err := jpeg.Encode(w, img, &jpeg.Options{Quality: 95}); err != nil {
			log.Printf("[ERROR] Gagal encode JPEG: %v", err)
			http.Error(w, "Gagal membuat gambar", http.StatusInternalServerError)
			return
		}
	case "webp":
		// Fallback ke PNG untuk WebP (Go standard tidak support WebP encoding tanpa library eksternal)
		w.Header().Set("Content-Type", "image/png")
		if err := png.Encode(w, img); err != nil {
			log.Printf("[ERROR] Gagal encode PNG: %v", err)
			http.Error(w, "Gagal membuat gambar", http.StatusInternalServerError)
			return
		}
	default: // png
		w.Header().Set("Content-Type", "image/png")
		if err := png.Encode(w, img); err != nil {
			log.Printf("[ERROR] Gagal encode PNG: %v", err)
			http.Error(w, "Gagal membuat gambar", http.StatusInternalServerError)
			return
		}
	}

	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("Access-Control-Allow-Origin", "*")

	log.Printf("[DONE] Berhasil generate %dx%d Julia Set (iter=%d, c=%.4f+%.4fi, palette=%s)",
		width, height, maxIter, realC, imagC, paletteID)
}

// healthHandler returns a simple health check response
func healthHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json")
	w.Header().Set("Access-Control-Allow-Origin", "*")
	fmt.Fprintln(w, `{"status":"ok","service":"batik-generator","palettes":["batik","warm","cool","vibrant","pastel","monochrome"]}`)
}

// ============================================================
// MAIN
// ============================================================

func main() {
	mux := http.NewServeMux()
	mux.HandleFunc("/generate", generateHandler)
	mux.HandleFunc("/health", healthHandler)

	// Serve static files (index.html) from current directory
	mux.Handle("/", http.FileServer(http.Dir(".")))

	addr := ":8081"
	log.Printf("🎨 Batik Fractal Generator Server berjalan di http://localhost%s", addr)
	log.Printf("Buka http://localhost%s di browser Anda", addr)

	if err := http.ListenAndServe(addr, mux); err != nil {
		log.Fatalf("Server error: %v", err)
	}
}
