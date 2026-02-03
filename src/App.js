export default function AuthApp() {
  const login = () => {
    window.dispatchEvent(
      new CustomEvent("AUTH_SUCCESS", {
        detail: { user: "Rajesh" },
      }),
    );
  };

  return (
    <div>
      <h2>Auth App</h2>
      <button onClick={login}>Login</button>
    </div>
  );
}
