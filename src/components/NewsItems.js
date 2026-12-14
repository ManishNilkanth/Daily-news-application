import React, { Component } from 'react'

export default class NewsItems extends Component {

    render() {
        const { news } = this.props;
        const date = new Date(news.publishedAt).toLocaleString(("en-US"), {
            timeZone: "Asia/Jakarta"
        });
        return (
            <div className="container">
                <article className="card h-100 shadow-sm border-0">

                    <img
                        src={news.urlToImage}
                        className="card-img-top"
                        alt="News thumbnail"
                    />

                    <div className="card-body d-flex flex-column">

                        <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
                            <span className="text-secondary small">
                               By :- {news.source.name}
                            </span>

                            <span className="text-secondary small">
                                {date}
                            </span>
                        </div>

                        <h5 className="card-title text-primary">
                            {news.title}
                        </h5>

                        <p className="card-text text-secondary">
                            {news.description}
                        </p>

                        <div className="d-flex justify-content-between align-items-center mt-auto pt-2">
                            <span className="text-secondary small">
                                Author :- {news.author}
                            </span>

                            <a
                                href={news.url}
                                className="text-decoration-none fw-bold text-info"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Read More →
                            </a>
                        </div>

                    </div>
                </article>
            </div>
        )
    }
}
