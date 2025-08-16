const dns = require('dns');
const { promisify } = require('util');

class UrlShortenerController {
    constructor(urlRepository) {
        this.urlModel = urlRepository;
        this.dnsLookup = promisify(dns.lookup);
    }

    async validateUrlWithDns(urlString) {
        try {
            // Parse the URL
            const url = new URL(urlString);
            
            // Check if protocol is http or https
            if (!['http:', 'https:'].includes(url.protocol)) {
                throw new Error('Invalid protocol. Only HTTP and HTTPS are allowed.');
            }

            // Perform DNS lookup
            await this.dnsLookup(url.hostname);
            return true;
        } catch (error) {
            if (error.code === 'ENOTFOUND') {
                throw new Error('Invalid URL');
            }
            throw error;
        }
    }

    async getOriginalUrl(req, res) {
        try {
            const originalUrl = await this.urlModel.getOriginalUrl(req.params.url);
            console.log("Retrieved original URL:", originalUrl);
            if (!originalUrl.original_url) {
                return res.status(404).json({ message: 'URL not found' });
            }
            res.redirect(originalUrl)
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving URL', error });
        }
    }

    async createShortenUrl(req, res) {
        try {
            const { url } = req.body;
            
            // Check if URL is provided
            if (!url) {
                return res.status(400).json({ error: 'No URL provided' });
            }

            console.log("Validating URL with DNS lookup:", url);
            
            // Validate URL with DNS lookup
            await this.validateUrlWithDns(url);
            
            console.log("Creating new short URL for:", url);
            const newShortenUrl = await this.urlModel.generateNewShortenUrl(url);
            
            res.status(201).json({
                original_url: newShortenUrl.original_url, 
                short_url: newShortenUrl.short_url 
            });
        } catch (error) {
            console.error('Error:', error.message);
            
            if (error.message === 'Invalid URL' || error.message.includes('Invalid protocol')) {
                return res.status(400).json({ error: 'invalid url'});
            }
            
            res.status(500).json({ error: 'Server error' });
        }
    }
}

module.exports = UrlShortenerController;