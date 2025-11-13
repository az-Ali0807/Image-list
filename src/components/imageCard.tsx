import './style.css';

interface ImageCardProps {
  key: string;
  name: string; 
  filename: string;

};

const ImageCard = ({key, name, filename}: ImageCardProps) =>  {
  return (
    <div className="card">
      <img alt={key} src={filename} />
      <p>{name}</p>
    </div>
  );
}

export default ImageCard;