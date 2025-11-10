import { useNavigate, useRouteError } from "react-router-dom";

export default function ErrorPage({ rootError }) {
  const error = useRouteError();
  const navigate = useNavigate();
  console.error(error);

  return (
    <div>
      <h1>Oops!</h1>
      <p>Sorry, an unexpected error has occurred.</p>
      <p>
        <i>{error.statusText || error.message}</i>
      </p>
      {rootError && (
        <button
          onClick={() => {
            navigate(-1);
          }}
        >
          Go back
        </button>
      )}
    </div>
  );
}
