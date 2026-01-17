interface CardProps {
  title: string;
  description: string;
  image?: string;
}

export default function Card ({ title, description, image }: CardProps) {
    return (
    <div className="max-w-sm rounded overflow-hidden shadow-lg bg-gray-800">
      {image && <img className="w-full" src={image} alt={title} />}
      <div className="px-6 py-4">
        <div className="font-bold text-xl mb-2 text-white">{title}</div>
        <p className="text-gray-300 text-base">{description}</p>
      </div>
    </div>
  );
}


