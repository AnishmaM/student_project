import { useNavigate } from "react-router-dom";
function Homee() {
  const navigate = useNavigate();
  const goToNextPage = () => {
    navigate("/next");
  };
  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={goToNextPage}>
        Go to Next Page
      </button>
    </div>
  );
}
export default Homee;
