import "./Login.scss";

export const Login = () => {
  return (
    <div className="login">
      <div className="login__container">
        <div className="login__logo">
          <img
            className="login__logo-icon"
            src="public/images/vault-logo.svg"
            alt="Vault-Tec Logo"
          />
          <h1 className="login__logo-text">VAULT-TEC</h1>
        </div>

        <div className="login__server">
          <div className="login__server-name">NOSTROMO</div>
          <div className="login__server-subtitle">MEDIA SERVER</div>
        </div>

        <div className="login__content">
          <div className="login__row">
            <div className="login__form-wrapper">
              <form className="login__form">
                <div className="login__field">
                  <label className="login__label" htmlFor="name">
                    NAME
                  </label>
                  <input
                    className="login__input"
                    placeholder="NAME"
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                  />
                </div>

                <div className="login__field">
                  <label className="login__label" htmlFor="password">
                    PASSWORD
                  </label>
                  <input
                    className="login__input"
                    placeholder="PASSWORD"
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                  />
                </div>
              </form>

              <button className="login__button" type="submit">
                LOGIN
              </button>
            </div>

            <div className="login__boy-icon">
              <img src="/images/vault-boy.svg" alt="Vault Boy" />
            </div>
          </div>
        </div>
        <div className="login__recovery">
          <a href="#" className="login__recovery-link">
            PASSWORD RECOVERY
          </a>
        </div>
      </div>
    </div>
  );
};
