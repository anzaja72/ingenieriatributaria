// Reconoce texto en español con Vision (macOS). Uso: ocr_vision salida_dir img1 img2 ...  Escribe TSV: x y ancho alto confianza texto
import Vision
import AppKit
let a = CommandLine.arguments
for f in a.dropFirst(2) {
  guard let im = NSImage(contentsOfFile: f), let cg = im.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("FALLO \(f)"); continue }
  let r = VNRecognizeTextRequest(); r.recognitionLevel = .accurate; r.recognitionLanguages = ["es-ES"]; r.usesLanguageCorrection = true
  try VNImageRequestHandler(cgImage: cg).perform([r])
  let o = (r.results ?? []).compactMap { b -> String? in guard let t = b.topCandidates(1).first else { return nil }
    let q = b.boundingBox; return String(format: "%.4f\t%.4f\t%.4f\t%.4f\t%.2f\t", q.minX, 1-q.maxY, q.width, q.height, t.confidence)+t.string }
  let n = ((f as NSString).lastPathComponent as NSString).deletingPathExtension
  try o.joined(separator: "\n").write(toFile: a[1]+"/"+n+".tsv", atomically: true, encoding: .utf8)
}
