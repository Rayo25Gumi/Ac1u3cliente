function Header({ title, user }) {
  return <h1>{title} {user ? user : 'usuario random'}</h1>;
}

function LikeButton() {
  const [likes, setLikes] = React.useState(0);

  function handleClick() {
    setLikes(likes + 1);
  }

  return <button onClick={handleClick}>Like ({likes})</button>;
}

function HomePage() {
  const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];

  return (
    <div>
      {names.map((name) => (
        <Header key={name} title="Bienvenido" user={name} />
      ))}

      <LikeButton />
      <LikeButton />
    </div>
  );
}

function renderApp() {
  const app = document.getElementById('app');
  const root = ReactDOM.createRoot(app);

  root.render(<HomePage />);
}

window.onload = renderApp;