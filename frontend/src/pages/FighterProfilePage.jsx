import { Navigate, useParams } from 'react-router-dom';

function FighterProfilePage({ fighters }) {

  const { name } = useParams();
  const fighter = fighters.find((f) => f.name === name);

  if (!fighters.length) return <p>Loading...</p>;
  if (!fighter) return <Navigate to="/" replace />;

  return (
    <>
      <h1>FightersProfilePage</h1>
      <p>{fighter.name}</p>
      <p>{fighter.record}</p>
      <p>{fighter.rating}</p>
    </>
  )
}
export default FighterProfilePage;
