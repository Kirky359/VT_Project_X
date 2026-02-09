import "./styles/index.scss";
import { Header } from "./components/shared/Header";
import { Login } from "./components/Login/Login";

function App() {
  return (
    <div className="crt-screen">
      <div className="crt-screen__scanlines crt-screen__scanlines--flickering"></div>
      <div className="crt-screen__vignette"></div>
      <div className="crt-screen__content">
        <Header />
        <Login />
      </div>
    </div>
  );
}

export default App;
