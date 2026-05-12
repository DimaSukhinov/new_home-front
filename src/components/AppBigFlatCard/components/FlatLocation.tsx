import React from "react";
import styles from "../styles.module.css";
import {MediumOutlined} from "@ant-design/icons";
import {LocationType} from "@/types/FlatType";

type FlatLocationPropsType = {
  location: LocationType;
};

export const FlatLocation = ({location}: FlatLocationPropsType) => {
  return (
    <div>
      <span>{location.city}, {location.address}</span>
      <div className={styles.metro}>
        {location.metroStation &&
          <MediumOutlined style={{color: location.metroLine}}/>
        }
        <span>{location.metroStation || location.area}</span>
      </div>
    </div>
  )
};
