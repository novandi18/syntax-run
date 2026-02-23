export type Language =
  | "javascript"
  | "python"
  | "css"
  | "rust"
  | "cpp"
  | "php"
  | "kotlin"
  | "go"
  | "swift"
  | "dart"
  | "sql";

export interface CodeSnippet {
  id: string;
  language: Language;
  label: string;
  code: string;
}

export const snippets: CodeSnippet[] = [
  // ─── JavaScript ────────────────────────────────────
  {
    id: "js-debounce",
    language: "javascript",
    label: "Debounce",
    code: `function debounce(fn, delay) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}`,
  },
  {
    id: "js-fetch",
    language: "javascript",
    label: "Fetch API",
    code: `async function fetchUsers() {
  const res = await fetch("/api/users");
  if (!res.ok) {
    throw new Error("Failed to fetch");
  }
  const data = await res.json();
  return data.users.filter(
    (u) => u.active === true
  );
}`,
  },
  {
    id: "js-reducer",
    language: "javascript",
    label: "Reducer",
    code: `function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return { count: 0 };
    default:
      return state;
  }
}`,
  },
  {
    id: "js-event-emitter",
    language: "javascript",
    label: "Event Emitter",
    code: `class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    const listeners = this.events[event];
    if (listeners) {
      listeners.forEach((fn) => fn(...args));
    }
  }
}`,
  },

  // ─── Python ────────────────────────────────────────
  {
    id: "py-decorator",
    language: "python",
    label: "Decorator",
    code: `def retry(max_attempts=3):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise e
        return wrapper
    return decorator`,
  },
  {
    id: "py-context-manager",
    language: "python",
    label: "Context Manager",
    code: `class FileManager:
    def __init__(self, filename, mode):
        self.filename = filename
        self.mode = mode
        self.file = None

    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file

    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.file:
            self.file.close()
        return False`,
  },
  {
    id: "py-binary-search",
    language: "python",
    label: "Binary Search",
    code: `def binary_search(arr, target):
    low, high = 0, len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
  },

  // ─── CSS ───────────────────────────────────────────
  {
    id: "css-grid-layout",
    language: "css",
    label: "Grid Layout",
    code: `.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  grid-template-rows: auto 1fr auto;
  gap: 1.5rem;
  padding: 2rem;
  min-height: 100vh;
}

.dashboard .card {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 1.5rem;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}`,
  },
  {
    id: "css-animation",
    language: "css",
    label: "Keyframe Animation",
    code: `@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-in {
  animation: slideIn 0.4s ease-out forwards;
}

.animate-in:nth-child(2) {
  animation-delay: 0.1s;
}

.animate-in:nth-child(3) {
  animation-delay: 0.2s;
}`,
  },
  {
    id: "css-dark-theme",
    language: "css",
    label: "Dark Theme",
    code: `:root {
  --bg-primary: #0f172a;
  --bg-secondary: #1e293b;
  --text-primary: #f8fafc;
  --text-muted: #94a3b8;
  --accent: #8b5cf6;
  --border: #334155;
}

body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}

a {
  color: var(--accent);
  text-decoration: none;
  transition: opacity 0.2s;
}`,
  },

  // ─── Rust ──────────────────────────────────────────
  {
    id: "rs-option-match",
    language: "rust",
    label: "Option Match",
    code: `fn find_user(id: u32) -> Option<String> {
    let users = vec![
        (1, "Alice"),
        (2, "Bob"),
        (3, "Charlie"),
    ];

    users
        .iter()
        .find(|(uid, _)| *uid == id)
        .map(|(_, name)| name.to_string())
}`,
  },
  {
    id: "rs-struct-impl",
    language: "rust",
    label: "Struct Impl",
    code: `struct Stack<T> {
    elements: Vec<T>,
}

impl<T> Stack<T> {
    fn new() -> Self {
        Stack {
            elements: Vec::new(),
        }
    }

    fn push(&mut self, item: T) {
        self.elements.push(item);
    }

    fn pop(&mut self) -> Option<T> {
        self.elements.pop()
    }

    fn is_empty(&self) -> bool {
        self.elements.is_empty()
    }
}`,
  },
  {
    id: "rs-error-handling",
    language: "rust",
    label: "Error Handling",
    code: `use std::fs;
use std::io;

fn read_config(path: &str) -> Result<String, io::Error> {
    let contents = fs::read_to_string(path)?;
    if contents.is_empty() {
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "Config file is empty",
        ));
    }
    Ok(contents)
}`,
  },

  // ─── C++ ───────────────────────────────────────────
  {
    id: "cpp-vector-sort",
    language: "cpp",
    label: "Vector Sort",
    code: `#include <vector>
#include <algorithm>

void sortDescending(std::vector<int>& nums) {
    std::sort(nums.begin(), nums.end(),
        [](int a, int b) {
            return a > b;
        });
}

int findMax(const std::vector<int>& nums) {
    if (nums.empty()) return -1;
    return *std::max_element(
        nums.begin(), nums.end()
    );
}`,
  },
  {
    id: "cpp-smart-ptr",
    language: "cpp",
    label: "Smart Pointer",
    code: `#include <memory>
#include <string>

class Logger {
    std::string name;
public:
    Logger(const std::string& n) : name(n) {}

    void log(const std::string& msg) const {
        std::cout << "[" << name << "] "
                  << msg << std::endl;
    }
};

auto createLogger(const std::string& name) {
    return std::make_unique<Logger>(name);
}`,
  },
  {
    id: "cpp-template",
    language: "cpp",
    label: "Template",
    code: `template <typename T>
class Queue {
    std::vector<T> data;
public:
    void enqueue(const T& item) {
        data.push_back(item);
    }

    T dequeue() {
        T front = data.front();
        data.erase(data.begin());
        return front;
    }

    bool empty() const {
        return data.empty();
    }

    size_t size() const {
        return data.size();
    }
};`,
  },

  // ─── PHP ───────────────────────────────────────────
  {
    id: "php-controller",
    language: "php",
    label: "Controller",
    code: `class UserController
{
    private UserRepository $repository;

    public function __construct(UserRepository $repo)
    {
        $this->repository = $repo;
    }

    public function index(): JsonResponse
    {
        $users = $this->repository->findAll();
        return new JsonResponse([
            'data' => $users,
            'count' => count($users),
        ]);
    }
}`,
  },
  {
    id: "php-middleware",
    language: "php",
    label: "Middleware",
    code: `class RateLimiter
{
    private int $maxRequests;
    private int $windowSeconds;
    private array $requests = [];

    public function __construct(int $max, int $window)
    {
        $this->maxRequests = $max;
        $this->windowSeconds = $window;
    }

    public function isAllowed(string $ip): bool
    {
        $now = time();
        $this->requests[$ip] = array_filter(
            $this->requests[$ip] ?? [],
            fn($t) => $t > $now - $this->windowSeconds
        );
        if (count($this->requests[$ip]) >= $this->maxRequests) {
            return false;
        }
        $this->requests[$ip][] = $now;
        return true;
    }
}`,
  },

  // ─── Kotlin ────────────────────────────────────────
  {
    id: "kt-data-class",
    language: "kotlin",
    label: "Data Class",
    code: `data class User(
    val id: Long,
    val name: String,
    val email: String,
    val isActive: Boolean = true
)

fun List<User>.filterActive(): List<User> {
    return this.filter { it.isActive }
        .sortedBy { it.name }
}

fun User.toDisplayName(): String {
    return "$name <$email>"
}`,
  },
  {
    id: "kt-sealed-class",
    language: "kotlin",
    label: "Sealed Class",
    code: `sealed class Result<out T> {
    data class Success<T>(val data: T) : Result<T>()
    data class Error(val message: String) : Result<Nothing>()
    object Loading : Result<Nothing>()
}

fun <T> Result<T>.getOrDefault(default: T): T {
    return when (this) {
        is Result.Success -> data
        is Result.Error -> default
        is Result.Loading -> default
    }
}`,
  },
  {
    id: "kt-coroutine",
    language: "kotlin",
    label: "Coroutine",
    code: `suspend fun fetchUserData(id: Int): User {
    return withContext(Dispatchers.IO) {
        val response = api.getUser(id)
        if (!response.isSuccessful) {
            throw ApiException(
                "Failed: \${response.code()}"
            )
        }
        response.body() ?: throw ApiException(
            "Empty response body"
        )
    }
}`,
  },

  // ─── Go ────────────────────────────────────────────
  {
    id: "go-http-handler",
    language: "go",
    label: "HTTP Handler",
    code: `func handleGetUsers(w http.ResponseWriter, r *http.Request) {
    if r.Method != http.MethodGet {
        http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
        return
    }

    users, err := db.GetAllUsers()
    if err != nil {
        http.Error(w, err.Error(), http.StatusInternalServerError)
        return
    }

    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(users)
}`,
  },
  {
    id: "go-goroutine",
    language: "go",
    label: "Goroutine",
    code: `func processItems(items []string) []Result {
    results := make(chan Result, len(items))
    var wg sync.WaitGroup

    for _, item := range items {
        wg.Add(1)
        go func(s string) {
            defer wg.Done()
            result := process(s)
            results <- result
        }(item)
    }

    wg.Wait()
    close(results)

    var output []Result
    for r := range results {
        output = append(output, r)
    }
    return output
}`,
  },
  {
    id: "go-interface",
    language: "go",
    label: "Interface",
    code: `type Cache interface {
    Get(key string) ([]byte, error)
    Set(key string, value []byte, ttl time.Duration) error
    Delete(key string) error
}

type memoryCache struct {
    data map[string]cacheEntry
    mu   sync.RWMutex
}

func NewMemoryCache() Cache {
    return &memoryCache{
        data: make(map[string]cacheEntry),
    }
}`,
  },

  // ─── Swift ─────────────────────────────────────────
  {
    id: "swift-protocol",
    language: "swift",
    label: "Protocol",
    code: `protocol Repository {
    associatedtype Entity
    func findAll() -> [Entity]
    func findById(_ id: String) -> Entity?
    func save(_ entity: Entity) throws
    func delete(_ id: String) throws
}

class UserRepository: Repository {
    typealias Entity = User
    private var storage: [String: User] = [:]

    func findAll() -> [User] {
        return Array(storage.values)
    }

    func findById(_ id: String) -> User? {
        return storage[id]
    }
}`,
  },
  {
    id: "swift-enum",
    language: "swift",
    label: "Enum",
    code: `enum NetworkError: Error {
    case noConnection
    case timeout(seconds: Int)
    case serverError(code: Int, message: String)
    case decodingFailed
}

func fetchData(from url: URL) async throws -> Data {
    guard let (data, response) = try? await URLSession.shared.data(from: url) else {
        throw NetworkError.noConnection
    }
    guard let http = response as? HTTPURLResponse,
          (200...299).contains(http.statusCode) else {
        throw NetworkError.serverError(
            code: 500, message: "Request failed"
        )
    }
    return data
}`,
  },
  {
    id: "swift-struct",
    language: "swift",
    label: "Struct",
    code: `struct Point {
    var x: Double
    var y: Double

    func distance(to other: Point) -> Double {
        let dx = x - other.x
        let dy = y - other.y
        return (dx * dx + dy * dy).squareRoot()
    }

    mutating func translate(dx: Double, dy: Double) {
        x += dx
        y += dy
    }
}`,
  },

  // ─── Dart ──────────────────────────────────────────
  {
    id: "dart-class",
    language: "dart",
    label: "Class",
    code: `class ApiService {
  final String baseUrl;
  final http.Client _client;

  ApiService({required this.baseUrl})
      : _client = http.Client();

  Future<Map<String, dynamic>> get(String path) async {
    final uri = Uri.parse('\$baseUrl\$path');
    final response = await _client.get(uri);
    if (response.statusCode != 200) {
      throw ApiException(
        'GET \$path failed: \${response.statusCode}',
      );
    }
    return jsonDecode(response.body);
  }
}`,
  },
  {
    id: "dart-stream",
    language: "dart",
    label: "Stream",
    code: `Stream<int> countDown(int from) async* {
  for (var i = from; i >= 0; i--) {
    await Future.delayed(
      const Duration(seconds: 1),
    );
    yield i;
  }
}

Future<void> main() async {
  await for (final count in countDown(5)) {
    print('Count: \$count');
  }
  print('Done!');
}`,
  },
  {
    id: "dart-mixin",
    language: "dart",
    label: "Mixin",
    code: `mixin Validator {
  bool isValidEmail(String email) {
    return RegExp(
      r'^[a-zA-Z0-9.]+@[a-zA-Z0-9]+\\.[a-zA-Z]+',
    ).hasMatch(email);
  }

  bool isValidPassword(String password) {
    return password.length >= 8 &&
        password.contains(RegExp(r'[A-Z]')) &&
        password.contains(RegExp(r'[0-9]'));
  }
}

class AuthService with Validator {
  bool validateCredentials(String email, String pwd) {
    return isValidEmail(email) && isValidPassword(pwd);
  }
}`,
  },

  // ─── SQL ───────────────────────────────────────────
  {
    id: "sql-join",
    language: "sql",
    label: "Join Query",
    code: `SELECT
    u.id,
    u.username,
    u.email,
    COUNT(o.id) AS total_orders,
    COALESCE(SUM(o.amount), 0) AS total_spent
FROM users u
LEFT JOIN orders o ON o.user_id = u.id
WHERE u.is_active = true
    AND u.created_at >= '2024-01-01'
GROUP BY u.id, u.username, u.email
HAVING COUNT(o.id) > 0
ORDER BY total_spent DESC
LIMIT 50;`,
  },
  {
    id: "sql-cte",
    language: "sql",
    label: "CTE Query",
    code: `WITH monthly_sales AS (
    SELECT
        DATE_TRUNC('month', sold_at) AS month,
        product_id,
        SUM(quantity) AS units_sold,
        SUM(price * quantity) AS revenue
    FROM sales
    WHERE sold_at >= NOW() - INTERVAL '12 months'
    GROUP BY month, product_id
),
ranked AS (
    SELECT *,
        RANK() OVER (
            PARTITION BY month
            ORDER BY revenue DESC
        ) AS rank
    FROM monthly_sales
)
SELECT * FROM ranked WHERE rank <= 5;`,
  },
  {
    id: "sql-create-table",
    language: "sql",
    label: "Create Table",
    code: `CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    stock INTEGER NOT NULL DEFAULT 0,
    category_id INTEGER REFERENCES categories(id),
    is_published BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    CHECK (price >= 0),
    CHECK (stock >= 0)
);`,
  },
];

export function getSnippetsByLanguage(language: Language): CodeSnippet[] {
  return snippets.filter((s) => s.language === language);
}

export function getRandomSnippet(language: Language): CodeSnippet {
  const filtered = getSnippetsByLanguage(language);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export interface LanguageConfig {
  id: Language;
  label: string;
  icon: string; // short abbreviation for the icon
}

export const languageConfigs: LanguageConfig[] = [
  { id: "javascript", label: "JavaScript", icon: "JS" },
  { id: "python", label: "Python", icon: "PY" },
  { id: "rust", label: "Rust", icon: "RS" },
  { id: "go", label: "Go", icon: "GO" },
  { id: "cpp", label: "C++", icon: "C+" },
  { id: "kotlin", label: "Kotlin", icon: "KT" },
  { id: "swift", label: "Swift", icon: "SW" },
  { id: "dart", label: "Dart", icon: "DA" },
  { id: "php", label: "PHP", icon: "PH" },
  { id: "sql", label: "SQL", icon: "SQ" },
  { id: "css", label: "CSS", icon: "CS" },
];

export const languageLabels: Record<Language, string> = Object.fromEntries(
  languageConfigs.map((c) => [c.id, c.label])
) as Record<Language, string>;
