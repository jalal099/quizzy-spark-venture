
import { useState } from 'react';

type Difficulty = 'all' | 'beginner' | 'intermediate' | 'expert';
type Tag = string;

interface FilterBarProps {
  tags: Tag[];
  onFilterChange: (filters: { difficulty: Difficulty; tags: Tag[] }) => void;
}

const FilterBar = ({ tags, onFilterChange }: FilterBarProps) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty>('all');
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

  const handleDifficultyChange = (difficulty: Difficulty) => {
    setSelectedDifficulty(difficulty);
    onFilterChange({ difficulty, tags: selectedTags });
  };

  const handleTagToggle = (tag: Tag) => {
    const updatedTags = selectedTags.includes(tag)
      ? selectedTags.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(updatedTags);
    onFilterChange({ difficulty: selectedDifficulty, tags: updatedTags });
  };

  return (
    <div className="w-full bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-medium mb-2">Difficulty</h3>
          <div className="flex flex-wrap gap-2">
            {(['all', 'beginner', 'intermediate', 'expert'] as const).map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => handleDifficultyChange(difficulty)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedDifficulty === difficulty
                    ? difficulty === 'all' 
                      ? 'bg-gray-800 text-white' 
                      : difficulty === 'beginner'
                        ? 'bg-green-600 text-white'
                        : difficulty === 'intermediate'
                          ? 'bg-blue-600 text-white'
                          : 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-medium mb-2">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedTags.includes(tag)
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
