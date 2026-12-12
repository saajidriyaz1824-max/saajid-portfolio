export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI' | 'ML' | 'C' | 'Web' | 'Academic' | 'DSA';
  description: string;
  problemStatement: string;
  solution: string;
  features: string[];
  technologies: string[];
  status: 'Completed' | 'Development' | 'Concept' | 'Academic';
  statusNote?: string;
  github: string | null;
  demo: string | null;
  thumbnail: string | null;
  gallery: string[];
  architecture: string;
  workflow: string[];
  algorithms: string[];
  challenges: string[];
  futureImprovements: string[];
  featured?: boolean;
}

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'AI', label: 'Artificial Intelligence' },
  { id: 'ML', label: 'Machine Learning' },
  { id: 'C', label: 'C Programming' },
  { id: 'Web', label: 'Web Development' },
  { id: 'Academic', label: 'Academic Projects' },
  { id: 'DSA', label: 'Data Structures & Algorithms' },
];

export const projects: Project[] = [
  {
    id: 'neurocore-inference-engine',
    title: 'NeuroCore',
    subtitle: 'Zero-dependency multi-threaded neural network inference runtime in C & C++',
    category: 'AI',
    description:
      'A high-performance deep learning inference engine built from scratch in C11 and C++17 featuring custom contiguous memory arenas, cache-blocked GEMM kernels, and fused activation operators for low-latency edge execution.',
    problemStatement:
      'Standard deep learning runtimes introduce heavy binary overhead and dynamic heap fragmentation, making deterministic, low-latency neural network execution difficult on resource-constrained edge hardware.',
    solution:
      'NeuroCore eliminates external BLAS and ML dependencies by combining bump-allocated tensor arenas, cache-tiled matrix multiplication kernels, and operator fusion across a lock-free POSIX thread pool.',
    features: [
      'Deterministic bump-allocated tensor memory arenas with zero per-layer malloc/free overhead',
      'Cache-blocked matrix multiplication (GEMM) kernels with loop unrolling and SIMD vectorization',
      'Fused linear + ReLU/GELU activation pipelines to minimize intermediate memory bandwidth',
      'Parallelized forward-pass execution across configurable POSIX worker threads',
    ],
    technologies: ['C11', 'C++17', 'POSIX Threads', 'SIMD Intrinsics', 'CMake'],
    status: 'Completed',
    statusNote: 'Benchmarked on CPU inference workloads with zero memory leaks under Valgrind.',
    github: 'https://github.com/saajidriyaz1824-max/neurocore-inference-engine',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Modular three-layer runtime: a static graph loader & operator-fusion pass at initialization, a contiguous arena memory planner that pre-calculates peak activation footprints, and a multi-threaded compute backend dispatching cache-tiled kernels.',
    workflow: [
      'Serialized model weights and layer topology are parsed into an internal computation graph',
      'Graph optimizer fuses adjacent MatMul/Conv2D and non-linear activation nodes',
      'Arena allocator reserves a single aligned memory block for all intermediate tensors',
      'Thread pool partitions output tiles across CPU cores to execute fused forward passes',
      'Output logits and layer latency telemetry are returned to the caller',
    ],
    algorithms: [
      'Cache-Blocked General Matrix Multiplication (Tiled GEMM)',
      'Graph Operator Fusion (Linear + Activation Merging)',
      'Linear Bump-Pointer Arena Allocation',
      'Work-Stealing / Static Tile Partitioning across Threads',
    ],
    challenges: [
      'Preventing false sharing across CPU cache lines when multiple threads write adjacent output tiles',
      'Aligning tensor buffer offsets to 32/64-byte boundaries for safe SIMD vector loads',
    ],
    futureImprovements: [
      'Add INT8 post-training quantization support for 4x memory compression',
      'Implement ONNX model importer for direct interoperability with PyTorch exports',
    ],
    featured: true,
  },
  {
    id: 'bytecode-vm-gc',
    title: 'Register-Based Bytecode VM & GC',
    subtitle: 'Custom compiler frontend, virtual machine, and tri-color mark-and-sweep collector in C',
    category: 'C',
    description:
      'An end-to-end scripting language runtime built in C featuring a recursive-descent Pratt parser, bytecode compiler, register-based execution loop, and automatic tri-color mark-and-sweep garbage collector.',
    problemStatement:
      'Understanding how high-level languages translate source code into deterministic execution and safe automatic memory management requires building the compiler, VM dispatch loop, and heap collector without managed runtime abstractions.',
    solution:
      'Designed a single-pass compiler that lowers expressions and control flow into compact register-addressed bytecode, paired with an isolated call-frame virtual machine and stop-the-world tri-color garbage collector.',
    features: [
      'Single-pass recursive-descent and Pratt operator-precedence parser emitting compact bytecode chunks',
      'Register-based instruction dispatch engine with isolated call frames and constant pools',
      'Automatic tri-color mark-and-sweep garbage collector preventing dangling pointers and heap leaks',
      'Built-in bytecode disassembler and live stack/register state inspector for low-level debugging',
    ],
    technologies: ['C', 'Compilers', 'Memory Management', 'Data Structures', 'GDB'],
    status: 'Completed',
    statusNote: 'Includes interactive REPL and step-by-step instruction trace mode.',
    github: 'https://github.com/saajidriyaz1824-max/bytecode-vm-gc',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Pipeline architecture separating lexical scanning, Pratt parsing, and bytecode emission from the runtime execution engine, where a centralized heap tracker triggers tri-color marking from root registers when allocation thresholds are crossed.',
    workflow: [
      'Tokenizer converts raw source code into a stream of lexical tokens',
      'Pratt parser resolves operator precedence and emits register-based bytecode instructions',
      'Virtual machine initializes root call frames and enters the opcode dispatch loop',
      'Heap allocator tracks live byte count and triggers mark-and-sweep GC when thresholds hit',
      'Unreachable heap objects are swept and freed while execution resumes seamlessly',
    ],
    algorithms: [
      'Pratt Top-Down Operator Precedence Parsing',
      'Tri-Color Mark-and-Sweep Garbage Collection',
      'Register Allocation & Call-Frame Windowing',
      'Hash-Table String Interning for O(1) Identifier Equality',
    ],
    challenges: [
      'Ensuring temporary objects created mid-expression remain rooted during garbage collection cycles',
      'Debugging subtle pointer-aliasing bugs across nested function call frames',
    ],
    futureImprovements: [
      'Upgrade dispatch loop to computed gotos for faster instruction decoding on GCC/Clang',
      'Add closures with lexical upvalue capture and peephole bytecode optimizations',
    ],
    featured: true,
  },
  {
    id: 'hemavision-net',
    title: 'HemaVision-Net',
    subtitle: 'Deep learning peripheral blood smear segmentation and CBC diagnostic correlation pipeline',
    category: 'ML',
    description:
      'An automated hematology analysis pipeline combining OpenCV stain normalization, instance segmentation, and PyTorch CNN classification to quantify blood cell morphology and correlate Complete Blood Count (CBC) parameters.',
    problemStatement:
      'Manual microscopic examination of peripheral blood smears is time-consuming, prone to inter-observer fatigue, and difficult to cross-verify rapidly against structured Complete Blood Count (CBC) lab reports.',
    solution:
      'HemaVision-Net normalizes microscope illumination variations, separates clustered erythrocytes and leukocytes via watershed-assisted segmentation, classifies cell subtypes with a CNN, and flags abnormal hematological indices.',
    features: [
      'Reinhard color-space stain normalization for consistent inference across varying microscope lighting',
      'Marker-controlled watershed and deep segmentation pipeline for separating touching red and white blood cells',
      'Automated extraction of nuclear-to-cytoplasmic ratio, circularity, and cell area metrics',
      'Clinical threshold correlation engine cross-checking cell counts against CBC report values',
    ],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'NumPy', 'SciPy'],
    status: 'Completed',
    statusNote: 'Validated on stained peripheral blood smear datasets and synthetic CBC test panels.',
    github: 'https://github.com/saajidriyaz1824-max/hemavision-net',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Three-stage biomedical vision pipeline: image preprocessing and stain normalization, cell instance segmentation and morphological feature extraction, followed by CNN subtype classification and rule-based CBC diagnostic synthesis.',
    workflow: [
      'High-resolution blood smear slide image and structured CBC values are ingested',
      'Color normalization and adaptive thresholding isolate cellular foreground from plasma background',
      'Distance-transform watershed splits overlapping red blood cell clusters into individual masks',
      'PyTorch CNN classifies extracted cell crops while computing geometric morphology metrics',
      'Diagnostic engine correlates differential counts with CBC indices to highlight anomalies',
    ],
    algorithms: [
      'Reinhard Color-Space Stain Normalization',
      'Euclidean Distance Transform & Marker-Controlled Watershed Segmentation',
      'Convolutional Neural Network (CNN) Morphological Classification',
      'Contour Moment & Nuclear-to-Cytoplasmic Ratio Analysis',
    ],
    challenges: [
      'Separating densely overlapping erythrocytes without over-segmenting single irregular cells',
      'Handling class imbalance across rare white blood cell subtypes during CNN training',
    ],
    futureImprovements: [
      'Integrate Grad-CAM visual attention overlays so clinicians can inspect model focus regions',
      'Export model weights to ONNX for browser-based inference directly inside lab portals',
    ],
    featured: true,
  },
  {
    id: 'vaultkv-storage-engine',
    title: 'VaultKV Storage Engine',
    subtitle: 'Crash-safe Log-Structured Merge-Tree (LSM) embedded key-value database in C++',
    category: 'DSA',
    description:
      'A persistent, high-throughput key-value storage engine implementing CRC32-verified Write-Ahead Logging (WAL), in-memory Skip-Lists, Bloom filters, and background SSTable compaction.',
    problemStatement:
      'Random in-place disk updates degrade write throughput and risk silent data corruption during unexpected power loss or process crashes.',
    solution:
      'VaultKV converts random writes into sequential append-only disk I/O using a Write-Ahead Log and sorted Skip-List MemTables that flush immutably into Bloom-filter-indexed SSTables.',
    features: [
      'CRC32-checksummed Write-Ahead Log (WAL) guaranteeing crash recovery with zero committed data loss',
      'Probabilistic Skip-List MemTable supporting O(log n) insertions, point lookups, and ordered range scans',
      'Immutable Sorted String Tables (SSTables) with sparse block indexes and in-memory Bloom filters',
      'Leveled background compaction merging overlapping SSTables and reclaiming tombstone-deleted keys',
    ],
    technologies: ['C++17', 'Data Structures', 'Algorithms', 'Systems Design', 'Linux'],
    status: 'Completed',
    statusNote: 'Tested against simulated crash-recovery and high-concurrency write workloads.',
    github: 'https://github.com/saajidriyaz1824-max/vaultkv-storage-engine',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Layered LSM storage architecture routing writes concurrently to an append-only WAL and active Skip-List MemTable, flushing frozen MemTables to disk levels, and serving reads through MemTable -> Bloom Filter -> Sparse SSTable Index.',
    workflow: [
      'Incoming Put/Delete mutation is serialized with a CRC32 checksum and appended to the WAL',
      'Mutation is inserted into the active in-memory Skip-List MemTable in sorted key order',
      'When MemTable size reaches threshold, it freezes and flushes asynchronously to a Level-0 SSTable',
      'Read queries check the active MemTable first, then use Bloom filters to skip non-matching SSTables',
      'Background compaction thread merges SSTable levels and purges shadowed or deleted entries',
    ],
    algorithms: [
      'Randomized Skip-List Indexing (O(log n) Search & Range Traversal)',
      'Space-Efficient Bloom Filters with Double Hashing',
      'K-Way Merge Sort for Leveled SSTable Compaction',
      'CRC32 Checksum Framing for Crash-Consistent Log Recovery',
    ],
    challenges: [
      'Coordinating concurrent read snapshots while background compaction swaps immutable SSTable files',
      'Tuning Bloom filter bits-per-key ratios to balance RAM footprint against false-positive disk seeks',
    ],
    futureImprovements: [
      'Add Snappy/LZ4 block compression to reduce SSTable storage footprint on disk',
      'Expose a lightweight RESP (Redis-compatible) TCP protocol layer for network clients',
    ],
    featured: false,
  },
  {
    id: 'neuroflow-memory-manager',
    title: 'NeuroFlow Systems Suite',
    subtitle: 'Multi-structure contact & priority record engine with undo stack and binary persistence in C',
    category: 'Academic',
    description:
      'A deterministic C data-structures application combining doubly linked lists, priority queues, LIFO undo stacks, and binary file serialization for fast indexed record management.',
    problemStatement:
      'Managing structured personal and academic contact networks in pure C without high-level standard collections requires careful pointer ownership, dynamic memory reallocation, and crash-safe binary persistence.',
    solution:
      'Engineered a modular CLI engine integrating multiple classical data structures—doubly linked lists for primary storage, priority queues for ranked retrieval, and an action stack for multi-step undo operations.',
    features: [
      'Dynamic doubly linked list storage with O(1) node insertion/deletion and bidirectional traversal',
      'Priority-ranked retrieval queue ordering records by relationship weight and access frequency',
      'LIFO command history stack enabling deterministic undo for accidental deletions and edits',
      'Binary file serialization persisting structured records cleanly across program restarts',
    ],
    technologies: ['C', 'Data Structures', 'Algorithms', 'File I/O', 'GCC'],
    status: 'Completed',
    statusNote: 'Built as part of B.E. Data Structures & Algorithms coursework at BITM.',
    github: 'https://github.com/saajidriyaz1824-max/neuroflow-c',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Modular C architecture separating core data structure primitives (linked list, stack, queue) from input validation and binary serialization handlers to prevent memory leaks.',
    workflow: [
      'Startup loader deserializes saved binary records into a dynamically allocated doubly linked list',
      'User mutations push inverse state snapshots onto the LIFO undo stack before modifying nodes',
      'Search and priority views traverse indexed pointers and rank entries by priority score',
      'Exit handler flushes updated structures to disk and frees all heap-allocated nodes',
    ],
    algorithms: [
      'Doubly Linked List Traversal & In-Place Pointer Rewiring',
      'Priority Queue Insertion & Ranked Filtering',
      'LIFO Undo State Stack Management',
      'Case-Insensitive Substring Search & Merge/Insertion Sorting',
    ],
    challenges: [
      'Eliminating dangling pointers when an undo operation restores a previously freed record node',
      'Handling cross-platform string comparison and buffered stdin sanitation cleanly in standard C',
    ],
    futureImprovements: [
      'Add a chained hash table index for O(1) exact name and phone lookups on large datasets',
      'Implement JSON/CSV export alongside the native binary storage format',
    ],
    featured: false,
  },
  {
    id: 'saajid-ai-portfolio',
    title: 'Interactive Developer & AI Portfolio',
    subtitle: 'Type-safe React, TypeScript & Tailwind CSS showcase with dynamic project deep-dives',
    category: 'Web',
    description:
      'A responsive, component-driven engineering portfolio built with React, TypeScript, Vite, and Tailwind CSS featuring category filtering, architectural project modals, and interactive terminal navigation.',
    problemStatement:
      'Static one-page resumes cannot effectively showcase system architectures, algorithmic workflows, or live project demos to technical recruiters.',
    solution:
      'Built a modular TypeScript web application backed by strongly typed data schemas that render filterable project cards, full architectural breakdowns, and direct resume access.',
    features: [
      'Strongly typed TypeScript data layer driving project filters, skill matrices, and profile metadata',
      'Multi-category filtering across AI, Machine Learning, C Programming, DSA, and Web projects',
      'Detailed project inspection views exposing problem statements, workflows, algorithms, and challenges',
      'Responsive dark-mode UI engineered with Tailwind CSS and Vite fast HMR',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    status: 'Completed',
    statusNote: 'Actively maintained and deployed for software engineering internship applications.',
    github: 'https://github.com/saajidriyaz1824-max',
    demo: null,
    thumbnail: null,
    gallery: [],
    architecture:
      'Clean separation of typed domain models in src/data/ from stateless UI presentation components in src/components/, enabling instant content updates without touching layout logic.',
    workflow: [
      'Typed data modules export structured arrays for projects, skills, and social links',
      'Category filter state dynamically slices and renders matching project cards',
      'Selecting a project opens a detailed view displaying architecture, workflow steps, and algorithms',
      'Direct resume integration serves the compiled placement PDF from static public assets',
    ],
    algorithms: [
      'Multi-Faceted Client-Side Category Filtering',
      'Declarative Component State Reconciliation',
    ],
    challenges: [
      'Structuring rich technical metadata (workflows, algorithms, challenges) cleanly without cluttering cards',
      'Ensuring fast mobile responsiveness and clean typography across all screen breakpoints',
    ],
    futureImprovements: [
      'Integrate live GitHub REST API repository stats (stars, last commit, language breakdown)',
      'Add interactive WebAssembly demos to run C projects directly inside the browser',
    ],
    featured: false,
  },
];