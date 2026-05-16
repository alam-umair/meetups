import classes from "./MeetupItem.module.css";
import Card from "../UI/Card";

import { useContext } from "react";
import FavouriteContext from "../../store/favourites-context";

const MeetupItem = ({ id, title, image, description, address }) => {
  const favouriteCtx = useContext(FavouriteContext);

  const favouriteItem = favouriteCtx.itemIsFavourite(id);

  const addToFavouriteHandler = () => {
    if (favouriteItem) {
      favouriteCtx.removeFavourites({
        id: id,
      });
    } else {
      favouriteCtx.addFavourites({
        id: id,
        title: title,
        image: image,
        description: description,
        address: address,
      });
    }
    console.log("id:", id);
  };

  return (
    <li className={classes.item}>
      <Card>
        <div className={classes.image}>
          <img src={image} alt={description}></img>
        </div>
        <div className={classes.content}>
          <h3>{title}</h3>
          <address>{address}</address>
          <p>{description}</p>
        </div>
        <div className={classes.actions}>
          <button onClick={addToFavouriteHandler}>
            {favouriteItem ? "Remove from favourites" : "Add To Favourites"}
          </button>
        </div>
      </Card>
    </li>
  );
};

export default MeetupItem;
