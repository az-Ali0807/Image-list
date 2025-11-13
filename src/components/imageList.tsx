import { useEffect, useState } from 'react';
import axios from 'axios';
import './style.css';

import ImageCard from './imageCard';

// interface ImageListProps {
//     name: string
//   }
  
  type imagelist = {
    _id : string;
    filename : string;
    name : string;
    onClick(): Boolean 
  }

  const ImageList = () => {

  const [data, setData ] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/get')
      .then(res => {
         setData(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="image-gallery">
      { data && data.map((image : imagelist) => {
        let url = "http://localhost:5000/uploads/" + image.filename;
        return  <ImageCard key={image._id} filename={url} name={image.name}/>
      })}
    </div>
  )
}

export default ImageList;