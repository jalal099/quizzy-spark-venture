
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import QuizCard from '../components/QuizCard';
import quizzes, { Quiz } from '../data/quizzes';

type Difficulty = 'all' | 'beginner' | 'intermediate' | 'expert';

const Index = () => {
  const [filteredQuizzes, setFilteredQuizzes] = useState<Quiz[]>(quizzes);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<{ difficulty: Difficulty; tags: string[] }>({
    difficulty: 'all',
    tags: [],
  });

  // Extract all unique tags from quizzes
  const allTags = Array.from(
    new Set(quizzes.flatMap((quiz) => quiz.tags))
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleFilterChange = (newFilters: { difficulty: Difficulty; tags: string[] }) => {
    setFilters(newFilters);
  };

  // Apply filters when search query or filters change
  useEffect(() => {
    let result = quizzes;

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter((quiz) => 
        quiz.title.toLowerCase().includes(query) || 
        quiz.description.toLowerCase().includes(query) || 
        quiz.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    // Filter by difficulty
    if (filters.difficulty !== 'all') {
      result = result.filter((quiz) => quiz.difficulty === filters.difficulty);
    }

    // Filter by tags
    if (filters.tags.length > 0) {
      result = result.filter((quiz) => 
        filters.tags.some((tag) => quiz.tags.includes(tag))
      );
    }

    setFilteredQuizzes(result);
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-gray-50 to-white">
          <div className="container mx-auto max-w-5xl text-center">
            <div className="animate-fade-in">
              <span className="inline-block text-sm font-medium bg-primary/10 text-primary px-3 py-1 rounded-full mb-4">
                Interactive Learning
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
                Test Your Knowledge with <span className="text-primary">Interactive</span> Quizzes
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                Explore a variety of quizzes on different topics, challenge yourself, and track your progress.
              </p>
            </div>
            
            <div className="animate-fade-in animate-delay-2">
              <SearchBar onSearch={handleSearch} />
            </div>
            
            <div className="mt-16 animate-fade-in animate-delay-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 rounded-xl text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                      <polyline points="22 4 12 14.01 9 11.01"></polyline>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium mb-2">Easy to Use</h3>
                  <p className="text-sm text-gray-500">
                    Simple, intuitive interface that makes taking quizzes enjoyable.
                  </p>
                </div>
                
                <div className="glass-card p-6 rounded-xl text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600">
                      <path d="m18 16 4-4-4-4"></path>
                      <path d="m6 8-4 4 4 4"></path>
                      <path d="m14.5 4-5 16"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium mb-2">Interactive Experience</h3>
                  <p className="text-sm text-gray-500">
                    Engaging quizzes with immediate feedback and explanations.
                  </p>
                </div>
                
                <div className="glass-card p-6 rounded-xl text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600">
                      <path d="M12 20h9"></path>
                      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium mb-2">Create Your Own</h3>
                  <p className="text-sm text-gray-500">
                    Build and share custom quizzes on any topic that interests you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quizzes Section */}
        <section className="py-16 px-6 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Filters Sidebar */}
              <div className="w-full md:w-1/4">
                <div className="md:sticky md:top-24">
                  <FilterBar tags={allTags} onFilterChange={handleFilterChange} />
                </div>
              </div>
              
              {/* Quiz Grid */}
              <div className="w-full md:w-3/4">
                <h2 className="text-2xl font-bold mb-6">
                  {filteredQuizzes.length === 0 
                    ? 'No quizzes found' 
                    : filteredQuizzes.length === quizzes.length 
                      ? 'All Quizzes' 
                      : `${filteredQuizzes.length} Quiz${filteredQuizzes.length === 1 ? '' : 'zes'} Found`}
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredQuizzes.map((quiz, index) => (
                    <QuizCard key={quiz.id} quiz={quiz} index={index} />
                  ))}
                </div>
                
                {filteredQuizzes.length === 0 && (
                  <div className="text-center py-12">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No quizzes found</h3>
                    <p className="text-gray-500 mb-4">Try adjusting your filters or search query</p>
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        setFilters({ difficulty: 'all', tags: [] });
                      }}
                      className="btn-quiz btn-primary"
                    >
                      Reset Filters
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
