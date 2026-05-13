import classes from "./MeetupItem.module.css";
import Card from "../UI/Card";

const MeetupItem = ({ title, image, description, address }) => {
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
          <button>Add To Favourites</button>
        </div>
      </Card>
    </li>
  );
};

export default MeetupItem;
