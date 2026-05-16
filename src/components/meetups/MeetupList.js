import MeetupItem from "./MeetupItem";
import classes from "./MeetupList.module.css";

const MeetupList = ({ meetups }) => {
  return (
    <div>
      {meetups.map((item) => {
        return (
          <ul className={classes.list} key={item.id}>
            {
              <MeetupItem
                id={item.id}
                title={item.title}
                description={item.description}
                image={item.image}
                address={item.address}
              />
            }
          </ul>
        );
      })}
    </div>
  );
};

export default MeetupList;
