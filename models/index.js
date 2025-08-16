class UrlRepository {
    constructor(db) {
        this.db = db;
    }

    getOriginalUrl(shortUrl) {
        return new Promise((resolve, reject) => {
            const query = "SELECT original_url FROM shorten_urls WHERE shorten_url = ?";
            this.db.get(query, [shortUrl], (err, rows) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(rows || null);
                }
            });
        });
    }

    generateNewShortenUrl(originalUrl) {
        console.log("Generating new short URL for:", originalUrl);
        return new Promise((resolve, reject) => {
            const shortUrl = Math.random().toString(36).substring(2, 8);
            console.log("Generated short URL:", shortUrl);
            const sql = "INSERT INTO shorten_urls (original_url, shorten_url) VALUES (?, ?)";
            this.db.run(sql, [originalUrl, shortUrl], function(err) {
                if (err) {
                    console.error('SQL Error:', err);
                    reject(err);
                } else {
                    resolve({ original_url: originalUrl, short_url: shortUrl });
                }
            });
        })
    }


    
}

module.exports = UrlRepository;