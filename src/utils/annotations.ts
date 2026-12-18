interface AnnotationItem {
  id: string;
  category: string;
  title: string;
  codeOrFormula: string;
  desc: string;
  invariant: string;
}

export const ANNOTATIONS: Record<string, AnnotationItem> = {
  // Mathematical parameter annotations
  "param-tau": {
    id: "param-tau",
    category: "MATHEMATICAL PARAMETER",
    title: "Prediction Horizon (τ)",
    codeOrFormula: "y_i = (P_{t_0 + τ} - P_{t_0}) / P_{t_0}",
    desc: "Batas waktu pelabelan masa depan (Forward Return Window). Jika observasi fitur dalam partisi latih ditarik dalam rentang [t_0, t_0 + τ] tanpa purging, model akan terkontaminasi aksi harga masa depan (Lookahead Bias).",
    invariant: "Purge Boundary: t_train_max < t_test_start - τ",
  },
  "param-h": {
    id: "param-h",
    category: "MATHEMATICAL PARAMETER",
    title: "Embargo Buffer Duration (h)",
    codeOrFormula: "T_embargo = (max(t_test), max(t_test) + h)",
    desc: "Asymmetric post-test buffer untuk menguras memori serial correlation dan autoregressive features (misal rolling 20-day volatility). Mencegah kebocoran informasi pasca-partisi uji ke partisi latih berikutnya.",
    invariant: "Embargo Horizon: t_train_min > max(t_test) + h",
  },
  "param-t0": {
    id: "param-t0",
    category: "POINT-IN-TIME WATERMARK",
    title: "Feature Observation Timestamp (t_{i,0})",
    codeOrFormula: "as_of_watermark = t_{i,0}  # Strictly monotonic",
    desc: "Waktu eksak ketika vektor fitur diobservasi. Semua atribut model wajib di-join secara Point-in-Time (As-Of) pada atau sebelum t_{i,0}.",
    invariant: "∀ feature f: timestamp(f) ≤ t_{i,0}",
  },
  "param-t1": {
    id: "param-t1",
    category: "LABEL RESOLUTION WATERMARK",
    title: "Label Resolution Watermark (t_{i,1})",
    codeOrFormula: "t_{i,1} = t_{i,0} + τ  # Realization point",
    desc: "Waktu penyelesaian akhir di mana nilai ground-truth y_i terealisasi di pasar. Informasi harga antara t_{i,0} dan t_{i,1} dilarang keras masuk ke training fold manapun.",
    invariant: "Leakage detected if any training sample t_j ∈ [t_{i,0}, t_{i,1}]",
  },
  "param-yi": {
    id: "param-yi",
    category: "GROUND TRUTH TARGET",
    title: "Forward Return Prediction Target (y_i)",
    codeOrFormula: "y_i = (P_{t_0 + τ} - P_{t_0}) / P_{t_0}",
    desc: "Target klasifikasi atau regresi model kuantitatif. Karena bergantung pada lintasan harga masa depan, target ini membutuhkan partition isolation mutlak.",
    invariant: "Zero backward leakage into prior folds",
  },
  "param-tdrain": {
    id: "param-tdrain",
    category: "SYSTEMS SLA INVARIANT",
    title: "Maximum Drain Deadline (T_drain)",
    codeOrFormula: "T_drain = Δt_ingress_sync + max(t_inference) + δ_serialize",
    desc: "Batas waktu pengurasan seluruh batch in-flight yang sedang berjalan di worker saat sinyal SIGTERM diterima, sebelum proses diterminasi.",
    invariant: "T_drain < T_k8s_grace_period - ε (Guarantees P(drop) = 0.00)",
  },
  "param-epsilon": {
    id: "param-epsilon",
    category: "SYSTEMS SLA INVARIANT",
    title: "Container Safety Margin (ε)",
    codeOrFormula: "ε ≥ 3.0 seconds (OS buffer unmount & CUDA cleanup)",
    desc: "Margin waktu cadangan yang dialokasikan khusus untuk sinkronisasi kernel CUDA, unmounting file descriptor, dan deallokasi memori sebelum hard SIGKILL dikirimkan oleh orchestrator.",
    invariant: "Worker exits cleanly with code 0 before SIGKILL",
  },
  "param-ingress-sync": {
    id: "param-ingress-sync",
    category: "NETWORKING INVARIANT",
    title: "Ingress Route Deprecation Window (Δt_ingress)",
    codeOrFormula: "Δt_ingress_sync ≈ 2.5 seconds (Envoy/Cilium TTL)",
    desc: "Waktu propagasi bagi service mesh atau ingress controller untuk menghapus worker pod dari routing table upstream setelah /live mengembalikan HTTP 503.",
    invariant: "Zero new client requests routed to draining pod",
  },

  // Code line justification annotations
  "code-assert-intersect": {
    id: "code-assert-intersect",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Defensive Set Intersection Assertion",
    codeOrFormula: "assert len(np.intersect1d(train_indices, test_indices)) == 0",
    desc: "Formal mathematical proof guarding against silent indexing bugs. Secara eksplisit memverifikasi bahwa irisan himpunan indeks training dan testing bernilai himpunan kosong ∅ sebelum partition iterator di-yield ke cross-validation trainer.",
    invariant: "Set(Train) ∩ Set(Test) = ∅ (Mathematically Zero Leakage)",
  },
  "code-purge-cutoff": {
    id: "code-purge-cutoff",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Purge Horizon Boundary Calculation",
    codeOrFormula: "t_purge_cutoff = t_test_start - np.timedelta64(self.label_horizon)",
    desc: "Mengeliminasi seluruh observasi data latih di sebelah kiri test window yang forward return window-nya melompat atau bertumpuk ke dalam periode evaluasi.",
    invariant: "Purge Window = [t_test_start - label_horizon, t_test_start]",
  },
  "code-embargo-cutoff": {
    id: "code-embargo-cutoff",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Post-Test Embargo Quarantine Horizon",
    codeOrFormula: "t_embargo_cutoff = t_test_label_end + np.timedelta64(self.embargo_duration)",
    desc: "Menambahkan zona karantina asimetris setelah test set berakhir untuk mencegah kebocoran autoregressive memory dan serial correlation pada model time-series kuantitatif.",
    invariant: "Embargo Window = (t_test_label_end, t_test_label_end + embargo_duration)",
  },
  "code-signal-handler": {
    id: "code-signal-handler",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Asynchronous POSIX Signal Trap",
    codeOrFormula: "loop.add_signal_handler(signal.SIGTERM, self._initiate_graceful_drain)",
    desc: "Mengaitkan handler langsung ke low-level asyncio event loop daripada modul threading standar Python. Mencegah signal handler terblokir oleh Python GIL saat kalkulasi tensor intensif.",
    invariant: "Signal delivery non-blocking across all worker threads",
  },
  "code-cuda-sync": {
    id: "code-cuda-sync",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "CUDA Stream Barrier Synchronization",
    codeOrFormula: "torch.cuda.synchronize()  # Force GPU stream flush",
    desc: "Memblokir proses Python sampai semua operasi asynchronous pada CUDA streams GPU yang sedang berjalan selesai dieksekusi secara tuntas, mencegah segmentasi memori /dev/shm menjadi zombie.",
    invariant: "Zero zombie GPU workers; all IPC memory buffers cleanly released",
  },
  "code-sys-exit": {
    id: "code-sys-exit",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Deterministic Clean Process Exit",
    codeOrFormula: "sys.exit(0)  # Clean exit before SIGKILL",
    desc: "Mengembalikan exit code 0 yang menandakan penghentian graceful sukses kepada Kubernetes/Docker daemon, mencegah kontainer ditandai sebagai crashed (OOMKilled/CrashLoopBackOff).",
    invariant: "Process terminates gracefully with exit code 0",
  },
  "code-protocol": {
    id: "code-protocol",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Hexagonal Outbound Port Contract",
    codeOrFormula: "class IFeatureStorageAdapter(Protocol):",
    desc: "Mendefinisikan outbound port menggunakan Python 3.12 Protocol (structural subtyping). Mengisolasi business logic dari Redis, DuckDB, atau Parquet tanpa membebani overhead inheritance runtime.",
    invariant: "Dependency Inversion: High-level feature domain decouples from driver",
  },
  "code-frozen-dataclass": {
    id: "code-frozen-dataclass",
    category: "ARCHITECTURAL CODE JUSTIFICATION",
    title: "Immutable Value Object Guarantee",
    codeOrFormula: "@dataclass(frozen=True)",
    desc: "Menjamin bahwa instance EntityKey atau FeatureValue tidak dapat dimutasi setelah dibuat, memastikan thread-safety saat diakses serentak oleh ribuan worker thread.",
    invariant: "Hashable & strictly immutable across all concurrent threads",
  },
};
