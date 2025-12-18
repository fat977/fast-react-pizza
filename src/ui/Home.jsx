import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser";
import Button from "./Button";

function Home() {
  const username = useSelector((state) => state.user.username);
  return (
    <div className="my-8 px-4 text-center sm:my-12 md:my-20">
      <h1 className="mb-6 text-lg font-semibold leading-snug sm:text-xl md:text-3xl">
        The best pizza.
        <br />
        <span className="mt-2 block text-base text-yellow-500 sm:text-lg md:text-2xl">
          Straight out of the oven, straight to you.
        </span>
      </h1>

      <div className="flex justify-center">
        {username === "" ? (
          <CreateUser />
        ) : (
          <Button to="/menu" type="primary" className="w-full sm:w-auto">
            Continue ordering, {username}
          </Button>
        )}
      </div>
    </div>
  );
}

export default Home;
