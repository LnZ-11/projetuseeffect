"use client"

interface CardProps {
  year: string;
  poster: string;
  title: string;
  type: string;
}

export default function Card({year, poster, title, type}: CardProps) {
    return(
        <div className="card bg-base-100 w-96 shadow-sm m-4">
            <figure>
                <img
                src={poster}
                alt="Movie" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">
                {title}
                {parseInt(year) >= 2023 && <div className="badge badge-secondary">NEW</div>}
                </h2>
                <p>{type}</p>
                <p>{year}</p>
                <div className="card-actions justify-end">
                </div>
            </div>
        </div>
    )
}
