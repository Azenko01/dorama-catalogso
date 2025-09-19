// This script can be used to automatically populate dorama data

const fetch = require("node-fetch")
const cheerio = require("cheerio")
const fs = require("fs").promises

class DoramaScraper {
  constructor() {
    this.baseUrl = "https://dorama.land"
    this.userAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
  }

  async searchDorama(title) {
    try {
      console.log(`[v0] Searching for: ${title}`)

      // Search on dorama.land
      const searchUrl = `${this.baseUrl}/?s=${encodeURIComponent(title)}`
      const response = await fetch(searchUrl, {
        headers: { "User-Agent": this.userAgent },
      })

      if (!response.ok) {
        console.log(`[v0] Search failed for ${title}: ${response.status}`)
        return null
      }

      const html = await response.text()
      const $ = cheerio.load(html)

      // Find first search result
      const firstResult = $(".post-item").first()
      if (firstResult.length === 0) {
        console.log(`[v0] No results found for: ${title}`)
        return null
      }

      const link = firstResult.find("a").attr("href")
      const cover = firstResult.find("img").attr("src")
      const resultTitle = firstResult.find(".post-title").text().trim()

      console.log(`[v0] Found: ${resultTitle} -> ${link}`)

      return {
        link: link || null,
        cover: cover || null,
        found_title: resultTitle,
      }
    } catch (error) {
      console.error(`[v0] Error searching for ${title}:`, error.message)
      return null
    }
  }

  async getDoramaDetails(url) {
    try {
      console.log(`[v0] Getting details from: ${url}`)

      const response = await fetch(url, {
        headers: { "User-Agent": this.userAgent },
      })

      if (!response.ok) {
        return null
      }

      const html = await response.text()
      const $ = cheerio.load(html)

      // Extract metadata
      const ogImage = $('meta[property="og:image"]').attr("content")
      const description = $('meta[property="og:description"]').attr("content")
      const title = $('meta[property="og:title"]').attr("content")

      return {
        cover: ogImage || null,
        description: description || null,
        title: title || null,
      }
    } catch (error) {
      console.error(`[v0] Error getting details:`, error.message)
      return null
    }
  }

  async processDoramaList(doramaList) {
    const results = []

    for (const dorama of doramaList) {
      console.log(`[v0] Processing: ${dorama.title_ru}`)

      // Skip if already has link
      if (dorama.link) {
        console.log(`[v0] Already has link, skipping: ${dorama.title_ru}`)
        results.push(dorama)
        continue
      }

      // Search for the dorama
      const searchResult = await this.searchDorama(dorama.title_ru)

      if (searchResult && searchResult.link) {
        // Get additional details
        const details = await this.getDoramaDetails(searchResult.link)

        const updatedDorama = {
          ...dorama,
          link: searchResult.link,
          cover: details?.cover || searchResult.cover || dorama.cover,
          description: details?.description || dorama.description,
        }

        results.push(updatedDorama)
        console.log(`[v0] Updated: ${dorama.title_ru}`)
      } else {
        results.push(dorama)
        console.log(`[v0] No link found for: ${dorama.title_ru}`)
      }

      // Add delay to avoid rate limiting
      await new Promise((resolve) => setTimeout(resolve, 2000))
    }

    return results
  }

  async saveResults(results, filename = "updated-dorama-data.json") {
    try {
      await fs.writeFile(filename, JSON.stringify(results, null, 2), "utf8")
      console.log(`[v0] Results saved to: ${filename}`)
    } catch (error) {
      console.error(`[v0] Error saving results:`, error.message)
    }
  }
}

// Example usage
async function main() {
  const scraper = new DoramaScraper()

  // Sample dorama list (you would import your actual data here)
  const sampleDoramas = [
    {
      id: 1,
      title_ru: "Цветок зла",
      title_local: "Квітка Зла",
      link: null,
      cover: null,
      preferred: "dorama.land",
      notes: "рус. озвучка",
    },
  ]

  console.log("[v0] Starting dorama scraping process...")
  const results = await scraper.processDoramaList(sampleDoramas)
  await scraper.saveResults(results)
  console.log("[v0] Scraping completed!")
}

// Uncomment to run the scraper
// main().catch(console.error);

module.exports = DoramaScraper
