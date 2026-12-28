import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  useNavigate
} from "react-router-dom";
import {
  Menu, X, Search, MapPin, BookOpen, Landmark,
  Palette, Music, ArrowRight, GraduationCap,
  User, LogIn, ChevronRight, Trophy, Plus,
  Trash2, CheckCircle, Globe, Compass
} from "lucide-react";
import "./App.css";

const heritageData = [
  {
    id: 1,
    name: "Taj Mahal",
    category: "Monument",
    state: "Uttar Pradesh",
    period: "17th Century",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900",
    description: "The Taj Mahal is a white marble mausoleum in Agra, commissioned by Mughal emperor Shah Jahan. It is renowned for its architecture, craftsmanship and cultural significance.",
    source: "https://whc.unesco.org/en/list/252/"
  },
  {
    id: 2,
    name: "Group of Monuments at Hampi",
    category: "Monument",
    state: "Karnataka",
    period: "14th–16th Century",
    image: "https://s7ap1.scene7.com/is/image/incredibleindia/2-vitthala-temple-complex-hampi-karnataka-city-hero?qlt=82&ts=1726721012585",
    description: "Hampi preserves the remains of the Vijayanagara Empire, including temples, palaces and remarkable stone architecture.",
    source: "https://whc.unesco.org/en/list/241/"
  },
  {
    id: 3,
    name: "Sun Temple, Konark",
    category: "Monument",
    state: "Odisha",
    period: "13th Century",
    image: "https://culture.gov.in/files/inline-images/small-world-heritage-new-22.png",
    description: "The Konark Sun Temple is an outstanding example of Kalinga architecture, designed in the form of a colossal chariot of the Sun God.",
    source: "https://whc.unesco.org/en/list/246/"
  },
  {
    id: 4,
    name: "Ajanta Caves",
    category: "Art & Architecture",
    state: "Maharashtra",
    period: "2nd Century BCE onwards",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ajantha_Cave_1.jpg?width=900",
    description: "The Ajanta Caves are famous for their ancient Buddhist rock-cut architecture, sculptures and paintings.",
    source: "https://whc.unesco.org/en/list/242/"
  }
];

const categories = [
  { name: "Monuments", icon: Landmark, description: "Explore India's historic monuments." },
  { name: "Festivals", icon: Music, description: "Discover India's colourful celebrations." },
  { name: "Art & Architecture", icon: Palette, description: "Explore traditional art and design." },
  { name: "Traditions", icon: Globe, description: "Learn about India's cultural practices." }
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-icon"><Landmark size={23}/></span>
        <span>Heritage<span className="brand-highlight">Hub</span>
          <small>LEARN • EXPLORE • PRESERVE</small>
        </span>
      </Link>

      <button className="menu-toggle" onClick={() => setOpen(!open)}>
        {open ? <X/> : <Menu/>}
      </button>

      <div className={`nav-links ${open ? "nav-open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/explore" onClick={() => setOpen(false)}>Explore Heritage</Link>
        <Link to="/learn" onClick={() => setOpen(false)}>Learning</Link>
        <Link to="/quiz" onClick={() => setOpen(false)}>Quiz</Link>
        <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
        <Link to="/admin" onClick={() => setOpen(false)}>Admin</Link>
        <Link to="/login" className="login-button" onClick={() => setOpen(false)}>
          <User size={16}/> Login
        </Link>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">DISCOVER THE SOUL OF INDIA</span>
          <h1>Every Heritage Has a <em>Story.</em></h1>
          <p>
            Explore India's incredible monuments, traditions, art and history.
            Discover the stories that connect our past with our future.
          </p>
          <div className="hero-actions">
            <Link to="/explore" className="primary-button">
              Explore Heritage <ArrowRight size={18}/>
            </Link>
            <Link to="/learn" className="outline-button">Start Learning</Link>
          </div>
          <div className="hero-note">
            <Globe size={17}/> Discover India's rich cultural legacy
          </div>
        </div>
      </section>

      <section className="stats-strip">
        <div><strong>5000+</strong><span>Years of History</span></div>
        <div><strong>43</strong><span>UNESCO World Heritage Sites*</span></div>
        <div><strong>28</strong><span>States to Explore</span></div>
        <div><strong>∞</strong><span>Stories to Discover</span></div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">DISCOVER SOMETHING NEW</span>
            <h2>Explore Our Heritage</h2>
            <p>Learn about the diverse cultural treasures of India.</p>
          </div>
          <Link to="/explore" className="text-link">View all <ArrowRight size={16}/></Link>
        </div>

        <div className="category-grid">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link to="/explore" className="category-card" key={cat.name}>
                <span className="category-icon"><Icon size={27}/></span>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className="card-arrow"><ArrowRight size={19}/></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section featured-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HISTORICAL TREASURES</span>
            <h2>Featured Heritage Sites</h2>
            <p>Discover some remarkable places from India's past.</p>
          </div>
          <Link to="/explore" className="text-link">Explore all <ArrowRight size={16}/></Link>
        </div>
        <HeritageCards items={heritageData.slice(0, 3)}/>
      </section>

      <section className="learning-banner">
        <div>
          <span className="eyebrow">LEARN AT YOUR OWN PACE</span>
          <h2>History is more than dates.<br/>It's our shared identity.</h2>
          <p>Explore educational modules, test your knowledge and track your learning journey.</p>
          <Link to="/learn" className="primary-button">Explore Learning <ArrowRight size={17}/></Link>
        </div>
        <div className="banner-icon"><GraduationCap size={100}/></div>
      </section>
    </>
  );
}

function HeritageCards({ items }) {
  return (
    <div className="heritage-grid">
      {items.map(item => (
        <Link to={`/heritage/${item.id}`} className="heritage-card" key={item.id}>
          <div className="heritage-image">
            <img src={item.image} alt={item.name}/>
            <span>{item.category}</span>
          </div>
          <div className="heritage-card-body">
            <h3>{item.name}</h3>
            <p><MapPin size={15}/> {item.state}</p>
            <div className="card-bottom">
              <small>{item.period}</small>
              <ArrowRight size={19}/>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function Explore() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = heritageData.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || item.category === category)
  );

  return (
    <main className="page section">
      <span className="eyebrow">DISCOVER INDIA</span>
      <h1 className="page-title">Explore Heritage</h1>
      <p className="page-subtitle">Discover monuments, historic places and cultural treasures.</p>

      <div className="search-bar">
        <Search size={20}/>
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search heritage sites..."/>
      </div>

      <div className="filter-row">
        {["All", "Monument", "Art & Architecture"].map(c => (
          <button key={c} className={category === c ? "filter active-filter" : "filter"}
            onClick={() => setCategory(c)}>{c}</button>
        ))}
      </div>

      {filtered.length ? <HeritageCards items={filtered}/> :
        <p className="empty-state">No matching heritage sites found. Try another search.</p>}
    </main>
  );
}

function Details() {
  const { id } = useParams();
  const item = heritageData.find(x => x.id === Number(id));

  if (!item) return <main className="section"><h2>Heritage entry not found.</h2><Link to="/explore">Back to Explore</Link></main>;

  return (
    <main className="section detail-page">
      <Link to="/explore" className="text-link">← Back to Explore</Link>
      <img className="detail-image" src={item.image} alt={item.name}/>
      <span className="eyebrow">{item.category}</span>
      <h1 className="page-title">{item.name}</h1>
      <div className="detail-meta"><MapPin size={17}/> {item.state} <span>•</span> {item.period}</div>
      <h2>About this heritage site</h2>
      <p className="detail-description">{item.description}</p>
      <div className="source-box">
        <strong>Reference and further reading</strong>
        <p>Read the UNESCO World Heritage Centre entry for this site.</p>
        <a href={item.source} target="_blank" rel="noreferrer">Visit official UNESCO reference ↗</a>
      </div>
      <Link to="/quiz" className="primary-button">Test Your Knowledge <ArrowRight size={17}/></Link>
    </main>
  );
}

function Learn() {
  const lessons = [
    {title:"Understanding Indian Monuments",type:"History",time:"15 minutes",description:"Learn how India's historic monuments reflect different periods, cultures and architectural styles."},
    {title:"Art and Architecture of India",type:"Art & Culture",time:"20 minutes",description:"Discover traditional artistic expression, sculpture and architectural heritage."},
    {title:"Preserving Our Cultural Heritage",type:"Heritage Awareness",time:"10 minutes",description:"Understand the importance of protecting historic sites and cultural knowledge."}
  ];

  return (
    <main className="section page">
      <span className="eyebrow">LEARN SOMETHING MEANINGFUL</span>
      <h1 className="page-title">Learning Modules</h1>
      <p className="page-subtitle">Structured learning resources to help you explore India's heritage.</p>
      <div className="module-grid">
        {lessons.map((lesson, i) => (
          <article className="module-card" key={lesson.title}>
            <span className="module-number">0{i+1}</span>
            <span className="eyebrow">{lesson.type}</span>
            <h3>{lesson.title}</h3>
            <p>{lesson.description}</p>
            <div className="module-footer">
              <span><BookOpen size={15}/> {lesson.time}</span>
              <Link to="/quiz" className="text-link">Start learning <ArrowRight size={15}/></Link>
            </div>
          </article>
        ))}
      </div>
      <div className="source-box">
        <strong>Learning references</strong>
        <p>For further reading, explore the official UNESCO heritage information and Ministry of Culture resources.</p>
        <a href="https://www.indiaculture.gov.in/" target="_blank" rel="noreferrer">Ministry of Culture, Government of India ↗</a>
      </div>
    </main>
  );
}

const questions = [
  {q:"In which city is the Taj Mahal located?",options:["Delhi","Agra","Jaipur","Lucknow"],answer:"Agra"},
  {q:"The Group of Monuments at Hampi is located in which state?",options:["Kerala","Tamil Nadu","Karnataka","Gujarat"],answer:"Karnataka"},
  {q:"The Konark Sun Temple is located in which state?",options:["Odisha","Maharashtra","Rajasthan","Punjab"],answer:"Odisha"},
  {q:"The Ajanta Caves are particularly famous for ancient Buddhist art and what else?",options:["Modern paintings","Rock-cut architecture","Glass buildings","Wooden bridges"],answer:"Rock-cut architecture"}
];

function Quiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.filter((q,i) => answers[i] === q.answer).length;

  function reset() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main className="section page quiz-page">
      <span className="eyebrow">KNOWLEDGE CHECK</span>
      <h1 className="page-title">Heritage Quiz</h1>
      <p className="page-subtitle">Test what you've learned about India's heritage.</p>
      {questions.map((q,i) => (
        <div className="question-card" key={i}>
          <h3>{i+1}. {q.q}</h3>
          <div className="option-grid">
            {q.options.map(option => (
              <button key={option}
                disabled={submitted}
                className={`quiz-option ${answers[i] === option ? "selected-option" : ""} ${submitted && option === q.answer ? "correct-option" : ""}`}
                onClick={() => setAnswers({...answers,[i]:option})}>
                {option}
                {submitted && option === q.answer && <CheckCircle size={17}/>}
              </button>
            ))}
          </div>
        </div>
      ))}
      {!submitted ? (
        <button className="primary-button" disabled={Object.keys(answers).length !== questions.length}
          onClick={() => setSubmitted(true)}>Submit Answers <ArrowRight size={17}/></button>
      ) : (
        <div className="result-card">
          <Trophy size={32}/>
          <h2>Your score: {score} / {questions.length}</h2>
          <p>{score === questions.length ? "Excellent work!" : "Good effort! Keep learning about India's heritage."}</p>
          <button className="primary-button" onClick={reset}>Try Again</button>
        </div>
      )}
    </main>
  );
}

function Dashboard() {
  const [completed, setCompleted] = useState([]);
  return (
    <main className="section page">
      <span className="eyebrow">YOUR LEARNING JOURNEY</span>
      <h1 className="page-title">Student Dashboard</h1>
      <p className="page-subtitle">Track your heritage learning activities.</p>
      <div className="dashboard-stats">
        <div><BookOpen/><strong>3</strong><span>Available Modules</span></div>
        <div><CheckCircle/><strong>{completed.length}</strong><span>Completed Modules</span></div>
        <div><Trophy/><strong>1</strong><span>Quiz Available</span></div>
      </div>
      <h2 className="subheading">My Learning Modules</h2>
      {["Understanding Indian Monuments","Art and Architecture of India","Preserving Our Cultural Heritage"].map((name,i) => (
        <div className="progress-row" key={name}>
          <div><strong>{name}</strong><small>{completed.includes(i) ? "Completed" : "Not completed"}</small></div>
          <button className="filter" onClick={() => setCompleted(completed.includes(i) ? completed.filter(x => x !== i) : [...completed,i])}>
            {completed.includes(i) ? "Mark incomplete" : "Mark complete"}
          </button>
        </div>
      ))}
      <Link to="/quiz" className="primary-button">Take Heritage Quiz <ArrowRight size={17}/></Link>
    </main>
  );
}

function Admin() {
  const [items, setItems] = useState(heritageData);
  const [name, setName] = useState("");
  const [state, setState] = useState("");

  function addItem(e) {
    e.preventDefault();
    if (!name.trim() || !state.trim()) return;
    setItems([...items,{id:Date.now(),name, state, category:"New entry",period:"Not specified",description:"This entry requires verified heritage information.",image:"",source:""}]);
    setName("");
    setState("");
  }

  return (
    <main className="section page">
      <span className="eyebrow">CONTENT MANAGEMENT</span>
      <h1 className="page-title">Admin Dashboard</h1>
      <p className="page-subtitle">Manage heritage entries in this demonstration interface.</p>
      <form className="admin-form" onSubmit={addItem}>
        <h3>Add a heritage entry</h3>
        <input required value={name} onChange={e => setName(e.target.value)} placeholder="Heritage name"/>
        <input required value={state} onChange={e => setState(e.target.value)} placeholder="State / Location"/>
        <button className="primary-button" type="submit"><Plus size={17}/> Add Entry</button>
      </form>
      <h2 className="subheading">Heritage content ({items.length})</h2>
      {items.map(item => (
        <div className="progress-row" key={item.id}>
          <div><strong>{item.name}</strong><small>{item.state}</small></div>
          <button className="delete-button" onClick={() => setItems(items.filter(x => x.id !== item.id))}><Trash2 size={17}/> Delete</button>
        </div>
      ))}
      <p className="demo-note">Demonstration only: changes are held in application memory and are not saved to a database yet. New entries need verified descriptions and references before publication.</p>
    </main>
  );
}

function Login() {
  const [role, setRole] = useState("Student");
  const [mode, setMode] = useState("Login");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  
async function submit(e) {
  e.preventDefault();

  const formData = new FormData(e.currentTarget);

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    role: role
  };

  try {
    const endpoint = mode === "Register" ? "register" : "login";

    const response = await fetch(
      `http://localhost:5000/api/auth/${endpoint}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    if (mode === "Login") {
      localStorage.setItem("heritage_token", data.token);
    }

    setMessage(data.message);
  } catch (error) {
    setMessage(error.message);
  }
}


  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <span className="brand-icon"><Landmark/></span>
        <span className="eyebrow">WELCOME TO HERITAGE HUB</span>
        <h1>{mode}</h1>
        <p>Access your heritage learning space.</p>
        {mode === "Register" && <input required name="name" placeholder="Full name" />}
        <input required type="email" name="email" placeholder="Email address" />
        <input required type="password" name="password" minLength="6" placeholder="Password" />
        <label>Select your role</label>
        <select value={role} onChange={e => setRole(e.target.value)}>
          <option>Student</option><option>Teacher</option><option>Admin</option>
        </select>
        <button className="primary-button" type="submit">{mode} <ArrowRight size={17}/></button>
        {message && <p className="success-message">{message}</p>}
        <button type="button" className="text-link auth-switch" onClick={() => {setMode(mode === "Login" ? "Register" : "Login");setMessage("");}}>
          {mode === "Login" ? "New learner? Create an account" : "Already registered? Login"}
        </button>
        <button type="button" className="text-link auth-switch" onClick={() => navigate("/")}>Back to Home</button>
      </form>
    </main>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <Landmark size={23}/>
        <strong>HeritageHub</strong>
        <p>Preserving the past. Inspiring the future.</p>
      </div>
      <div className="footer-links">
        <Link to="/explore">Explore</Link>
        <Link to="/learn">Learning</Link>
        <Link to="/quiz">Quiz</Link>
        <Link to="/login">Login</Link>
      </div>
      <small>© 2026 Heritage Learning Hub | Educational project</small>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/explore" element={<Explore/>}/>
        <Route path="/heritage/:id" element={<Details/>}/>
        <Route path="/learn" element={<Learn/>}/>
        <Route path="/quiz" element={<Quiz/>}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="/login" element={<Login/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}