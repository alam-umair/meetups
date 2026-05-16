import { Link } from "react-router-dom";

import classes from "./MainNavigation.module.css";

import { useContext } from "react";
import FavouriteContext from "../../store/favourites-context";

const MainNavigation = () => {
  const favouriteCtx = useContext(FavouriteContext);

  return (
    <header className={classes.header}>
      <div className={classes.logo}>Meetups</div>
      <div className={classes.nav}>
        <nav>
          <ul>
            <li>
              <Link to="/"> All Meetups</Link>
            </li>
            <li>
              <Link to="/new-meetups"> Add New Meetups</Link>
            </li>
            <li>
              <Link to="/favourites">
                Favourites
                <span className={classes.badge}>
                  {favouriteCtx.numberOfUserFavourite}
                </span>
              </Link>
            </li>
          </ul>
        </nav>
        <button onClick={favouriteCtx.toggleTheme} className={classes.btn}>
          {favouriteCtx.newTheme}
        </button>
      </div>
    </header>
  );
};

export default MainNavigation;
