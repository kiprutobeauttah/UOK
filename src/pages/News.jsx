import { useState, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faCalendar, 
  faUser,
  faTag,
  faSpinner,
  faArrowLeft,
  faShare,
  faClock
} from '@fortawesome/free-solid-svg-icons'
import { newsApi } from '../services/api'

function News({ onNavigateBack }) {
  const [newsArticles, setNewsArticles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedArticle, setSelectedArticle] = useState(null)

  useEffect(() => {
    async function fetchNews() {
      try {
        const data = await newsApi.getAll()
        setNewsArticles(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchNews()
  }, [])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const getReadTime = (content) => {
    const wordsPerMinute = 200
    const words = content?.split(/\s+/).length || 0
    const minutes = Math.ceil(words / wordsPerMinute)
    return `${minutes} min read`
  }

  // Article Detail View
  if (selectedArticle) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Hero Image */}
        {selectedArticle.image_url && (
          <div className="relative h-96 w-full">
            <img 
              src={selectedArticle.image_url} 
              alt={selectedArticle.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 left-6 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowLeft} />
              Back to News
            </button>
          </div>
        )}

        {/* Article Content */}
        <div className="max-w-4xl mx-auto px-4 -mt-32 relative z-10">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            {/* Category Badge */}
            {selectedArticle.category && (
              <div className="px-8 pt-8">
                <span className="bg-[#8B1A1A] text-white px-4 py-1 rounded-full text-sm font-medium">
                  {selectedArticle.category}
                </span>
              </div>
            )}

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 px-8 pt-4 pb-4">
              {selectedArticle.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 px-8 pb-6 text-gray-500 border-b">
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendar} className="text-[#8B1A1A]" />
                {formatDate(selectedArticle.published_at)}
              </span>
              <span className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="text-[#8B1A1A]" />
                {getReadTime(selectedArticle.content)}
              </span>
              {selectedArticle.author_name && (
                <span className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faUser} className="text-[#8B1A1A]" />
                  {selectedArticle.author_name}
                </span>
              )}
            </div>

            {/* Summary */}
            {selectedArticle.summary && (
              <div className="px-8 py-6 bg-gray-50 border-b">
                <p className="text-xl text-gray-700 italic leading-relaxed">
                  {selectedArticle.summary}
                </p>
              </div>
            )}

            {/* Content */}
            <div className="px-8 py-8">
              <div className="prose prose-lg max-w-none">
                {selectedArticle.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Share Section */}
            <div className="px-8 py-6 bg-gray-50 border-t flex items-center justify-between">
              <span className="text-gray-500 text-sm">Share this article</span>
              <button className="flex items-center gap-2 text-[#8B1A1A] hover:text-[#6B0F0F]">
                <FontAwesomeIcon icon={faShare} />
                Share
              </button>
            </div>
          </div>

          {/* Back Button at Bottom */}
          <div className="text-center py-8">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="bg-[#8B1A1A] text-white px-8 py-3 rounded-lg hover:bg-[#6B0F0F] transition"
            >
              ← Back to All News
            </button>
          </div>
        </div>
      </div>
    )
  }

  // News List View
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-[#8B1A1A] text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <button 
            onClick={onNavigateBack}
            className="mb-4 text-white/80 hover:text-white transition"
          >
            ← Back to Home
          </button>
          <h1 className="text-5xl font-bold mb-4">News & Updates</h1>
          <p className="text-xl text-white/90">Stay informed about the latest happenings at University of Kenya</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <FontAwesomeIcon icon={faSpinner} spin className="text-4xl text-[#8B1A1A]" />
          </div>
        ) : error ? (
          <div className="text-center py-20">
            <p className="text-red-600 mb-4">Failed to load news: {error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-[#8B1A1A] text-white px-6 py-2 rounded hover:bg-[#6B0F0F]"
            >
              Retry
            </button>
          </div>
        ) : newsArticles.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p>No news articles available at this time.</p>
          </div>
        ) : (
          <>
            {/* Featured Article (First One) */}
            {newsArticles.length > 0 && (
              <div 
                className="mb-12 cursor-pointer group"
                onClick={() => setSelectedArticle(newsArticles[0])}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  {newsArticles[0].image_url ? (
                    <img 
                      src={newsArticles[0].image_url} 
                      alt={newsArticles[0].title}
                      className="w-full h-96 object-cover group-hover:scale-105 transition duration-500"
                    />
                  ) : (
                    <div className="w-full h-96 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F]"></div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    {newsArticles[0].category && (
                      <span className="bg-[#8B1A1A] text-white px-3 py-1 rounded-full text-sm mb-4 inline-block">
                        {newsArticles[0].category}
                      </span>
                    )}
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                      {newsArticles[0].title}
                    </h2>
                    <p className="text-white/80 text-lg mb-4 line-clamp-2">
                      {newsArticles[0].summary}
                    </p>
                    <div className="flex items-center gap-4 text-white/70 text-sm">
                      <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faCalendar} />
                        {formatDate(newsArticles[0].published_at)}
                      </span>
                      <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faClock} />
                        {getReadTime(newsArticles[0].content)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Rest of Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.slice(1).map((article) => (
                <div 
                  key={article.id} 
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer group"
                  onClick={() => setSelectedArticle(article)}
                >
                  {article.image_url ? (
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={article.image_url} 
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                    </div>
                  ) : (
                    <div className="h-48 bg-gradient-to-br from-[#8B1A1A] to-[#6B0F0F]"></div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <FontAwesomeIcon icon={faCalendar} />
                        {formatDate(article.published_at)}
                      </span>
                      {article.category && (
                        <span className="bg-[#8B1A1A]/10 text-[#8B1A1A] px-2 py-0.5 rounded text-xs font-medium">
                          {article.category}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-[#8B1A1A] transition line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                      {article.summary || article.content?.substring(0, 150) + '...'}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t">
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <FontAwesomeIcon icon={faClock} />
                        {getReadTime(article.content)}
                      </span>
                      <span className="text-[#8B1A1A] font-semibold text-sm group-hover:underline">
                        Read More →
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default News
