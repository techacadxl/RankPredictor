'use client'

import React, { useState } from 'react'
import './page.css'

// JEE Main Rank Data (updated for 300 marks)
const rankData = [
  { scoreRange: '300-290', percentileRange: '100-99.999', rankRange: '1-15' },
  { scoreRange: '290-280', percentileRange: '99.999-99.997', rankRange: '15-50' },
  { scoreRange: '280-270', percentileRange: '99.997-99.994', rankRange: '50-100' },
  { scoreRange: '270-260', percentileRange: '99.994-99.988', rankRange: '100-400' },
  { scoreRange: '260-250', percentileRange: '99.988-99.975', rankRange: '400-750' },
  { scoreRange: '250-240', percentileRange: '99.975-99.956', rankRange: '750-1200' },
  { scoreRange: '240-230', percentileRange: '99.956-99.929', rankRange: '1200-1900' },
  { scoreRange: '230-220', percentileRange: '99.929-99.894', rankRange: '1900-2700' },
  { scoreRange: '220-210', percentileRange: '99.894-99.845', rankRange: '2700-3800' },
  { scoreRange: '210-200', percentileRange: '99.845-99.782', rankRange: '3800-5300' },
  { scoreRange: '200-190', percentileRange: '99.782-99.689', rankRange: '5300-7400' },
  { scoreRange: '190-180', percentileRange: '99.689-99.573', rankRange: '7400-9100' },
  { scoreRange: '180-170', percentileRange: '99.573-99.431', rankRange: '9100-13200' },
  { scoreRange: '170-160', percentileRange: '99.431-99.240', rankRange: '13200-17300' },
  { scoreRange: '160-150', percentileRange: '99.240-98.990', rankRange: '17300-22500' },
  { scoreRange: '150-140', percentileRange: '98.990-98.667', rankRange: '22500-29100' },
  { scoreRange: '140-130', percentileRange: '98.667-98.254', rankRange: '29100-37400' },
  { scoreRange: '130-120', percentileRange: '98.254-97.686', rankRange: '37400-48000' },
  { scoreRange: '120-110', percentileRange: '97.686-96.978', rankRange: '48000-62000' },
  { scoreRange: '110-100', percentileRange: '96.978-96.065', rankRange: '62000-79000' },
  { scoreRange: '100-90', percentileRange: '96.065-94.749', rankRange: '79000-102000' },
  { scoreRange: '90-80', percentileRange: '94.749-93.153', rankRange: '102000-135000' },
  { scoreRange: '80-70', percentileRange: '93.153-90.702', rankRange: '135000-183000' },
  { scoreRange: '70-60', percentileRange: '90.702-86.908', rankRange: '183000-261000' },
  { scoreRange: '60-50', percentileRange: '86.908-80.982', rankRange: '261000-381000' },
  { scoreRange: '50-40', percentileRange: '80.982-71.302', rankRange: '381000-568000' },
  { scoreRange: '40-30', percentileRange: '71.302-56.569', rankRange: '568000-844000' },
  { scoreRange: '30-20', percentileRange: '56.569-33.229', rankRange: '844000-1118000' },
  { scoreRange: '20-10', percentileRange: '33.229-9.695', rankRange: '1118000-1322000' },
  { scoreRange: '10-0', percentileRange: '9.695-0.844', rankRange: '1322000-1475103' }
]

// Course recommendations based on rank
const getCourseRecommendations = (rank: number) => {
  if (rank <= 1000) {
    return [
      {
        name: "Super 30 - JEE 2027",
        description: "Elite program for top performers",
        price: "₹60,000",
        originalPrice: "₹80,000",
        discount: "25% OFF",
        url: "https://courses.acadxl.com/courses/Super-30--For-Class-12th-JEE-2027-68da6b62fccc9729be64c948",
        level: "Advanced",
        color: "#4CAF50"
      }
    ]
  } else if (rank <= 10000) {
    return [
      {
        name: "MATRIX Recorded Lectures",
        description: "Self-paced learning for JEE 2026",
        price: "₹4,999",
        originalPrice: null,
        discount: null,
        url: "https://courses.acadxl.com/courses/INTERSTELLAR-RECORDED-LECTURES-1749123432464-6841816827fd894f3c9da548",
        level: "Intermediate",
        color: "#2196F3"
      }
    ]
  } else {
    return [
      {
        name: "INCEPTION Recorded Lectures",
        description: "Foundation course for JEE 2027",
        price: "₹4,999",
        originalPrice: null,
        discount: null,
        url: "https://courses.acadxl.com/courses/INCEPTION-RECORDED-LECTURES-683af3b4d7965603c82ebf76",
        level: "Foundation",
        color: "#FF9800"
      }
    ]
  }
}

interface PredictionResult {
  marks: number
  predictedRank: string
  percentileRange: string
  exactRank: string
}

export default function Home() {
  const [marks, setMarks] = useState<string>('')
  const [result, setResult] = useState<PredictionResult | null>(null)
  const [error, setError] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [hasCalculated, setHasCalculated] = useState<boolean>(false)

  const predictRank = () => {
    setError('')
    setResult(null)
    setIsLoading(true)
    setHasCalculated(false)

    const numericMarks = parseFloat(marks)
    
    // Input validation
    if (!marks || marks.trim() === '') {
      setError('Please enter your marks!')
      setIsLoading(false)
      return
    }

    if (isNaN(numericMarks)) {
      setError('Please enter a valid number!')
      setIsLoading(false)
      return
    }
    
    if (numericMarks < 0 || numericMarks > 300) {
      setError('Marks should be between 0 and 300!')
      setIsLoading(false)
      return
    }

    let predictedRank = 'N/A'
    let percentileRange = 'N/A'
    let exactRank = 'N/A'

    // Simulate calculation delay for better UX
    setTimeout(() => {
      // Find matching score range and calculate exact rank
      for (const item of rankData) {
        const [maxScore, minScore] = item.scoreRange.split('-').map(Number)
        if (numericMarks <= maxScore && numericMarks >= minScore) {
          predictedRank = item.rankRange
          percentileRange = item.percentileRange
          
          // Calculate exact rank within the range
          const [maxRank, minRank] = item.rankRange.split('-').map(Number)
          const scoreRange = maxScore - minScore
          const rankRange = maxRank - minRank
          const positionInScoreRange = (numericMarks - minScore) / scoreRange
          const calculatedRank = Math.round(minRank + (positionInScoreRange * rankRange))
          
          exactRank = calculatedRank.toString()
          break
        }
      }

      // Handle edge cases
      if (predictedRank === 'N/A') {
        if (numericMarks > 300) {
          predictedRank = '1-15'
          percentileRange = '100-99.999'
          exactRank = '1'
        } else if (numericMarks < 0) {
          predictedRank = '1322000-1475103'
          percentileRange = '9.695-0.844'
          exactRank = '1475103'
        }
      }

      setResult({
        marks: numericMarks,
        predictedRank,
        percentileRange,
        exactRank
      })

      setIsLoading(false)
      setHasCalculated(true)
    }, 1500) // 1.5 second delay for realistic calculation feel
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      predictRank()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setMarks(value)
    
    // Clear previous results when user changes input
    if (hasCalculated && result) {
      setResult(null)
      setHasCalculated(false)
    }
  }

  return (
    <div className="main-container">
      <div className="page-header">
        <h1 className="main-title">Know Your Rank</h1>
        <p className="page-subtitle">Discover your JEE Main rank and unlock the perfect course for your success</p>
      </div>
      
      <div className="content-grid">
        {/* Left Section - Rank Predictor */}
        <div className="left-section">
          <div className="predictor-card">
            <div className="card-tag">
              <svg className="tag-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="8.5" cy="7" r="4"/>
                <path d="M20 8v6l3 3"/>
                <path d="M17 11l-3 3-3-3"/>
              </svg>
              JEE MAIN RANK PREDICTOR
            </div>
            
            <h2 className="card-title">Ready to predict your rank?</h2>
            <p className="card-subtitle">See where your JEE Main score can take you!</p>
            
            <div className="input-section">
              <label htmlFor="marksInput" className="input-label">Score out of 300</label>
              <div className="input-group">
                <input
                  id="marksInput"
                  type="number"
                  value={marks}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your score"
                  min="0"
                  max="300"
                  className="marks-input"
                />
                <button 
                  onClick={predictRank} 
                  className="predict-btn" 
                  disabled={isLoading || !marks.trim()}
                  aria-label="Predict JEE rank based on entered marks"
                >
                  {isLoading ? (
                    <>
                      <div className="loader"></div>
                      Calculating...
                    </>
                  ) : (
                    <>
                      <svg className="button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                      </svg>
                      Predict my rank
                    </>
                  )}
                </button>
              </div>
            </div>
            
            <div className="card-footer">
              ✨ Get personalized course recommendations based on your rank ✨
            </div>
          </div>
        </div>

        {/* Right Section - Course Recommendations */}
        <div className="right-section">
          <h2 className="section-title">Recommended Courses</h2>
          
          {result && (
            <div className="course-recommendations">
              {getCourseRecommendations(parseInt(result.exactRank)).map((course, index) => (
                <div key={index} className="course-card" style={{ borderLeft: `4px solid ${course.color}` }}>
                  <div className="course-header">
                    <h3 className="course-name">{course.name}</h3>
                    <span className="course-level" style={{ backgroundColor: course.color }}>
                      {course.level}
                    </span>
                  </div>
                  <p className="course-description">{course.description}</p>
                  <div className="course-pricing">
                    <span className="current-price">{course.price}</span>
                    {course.originalPrice && (
                      <span className="original-price">{course.originalPrice}</span>
                    )}
                    {course.discount && (
                      <span className="discount">{course.discount}</span>
                    )}
                  </div>
                  <a 
                    href={course.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="course-btn"
                    style={{ backgroundColor: course.color }}
                  >
                    View Course
                  </a>
                </div>
              ))}
            </div>
          )}
          
          {!result && (
            <div className="placeholder-content">
              <div className="placeholder-card">
                <svg className="placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <h3>Get Course Recommendations</h3>
                <p>Enter your JEE Main score to get personalized course recommendations based on your predicted rank.</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="error-message">
          ⚠️ {error}
        </div>
      )}

      {result && (
        <div className="result-section" role="region" aria-label="Prediction Results">
          <div className="result-title">
            <svg className="title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 3v18h18"/>
              <path d="M18.5 3L9 12l-4-4"/>
            </svg>
            Prediction Results
          </div>
          <div className="result-cards-grid">
            <div className="result-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4m-5-4V3a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4m-6 0h6m-6 0l-3 3m3-3l3 3"/>
                </svg>
              </div>
              <div className="card-content">
                <h3 className="card-label">Your Marks</h3>
                <p className="card-value">{result.marks}</p>
              </div>
            </div>
            
            <div className="result-card highlight-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6m0 5h12m-12 0v4a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9m-12 0H4.5a2.5 2.5 0 0 0 0 5H6"/>
                  <path d="M12 2v6m0 0l-2-2m2 2l2-2"/>
                </svg>
              </div>
              <div className="card-content">
                <h3 className="card-label">Expected Rank</h3>
                <p className="card-value highlight-value">{result.exactRank}</p>
              </div>
            </div>
            
            <div className="result-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18"/>
                  <path d="M18.5 3L9 12l-4-4"/>
                </svg>
              </div>
              <div className="card-content">
                <h3 className="card-label">Rank Range</h3>
                <p className="card-value">{result.predictedRank}</p>
              </div>
            </div>
            
            <div className="result-card">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v6l4 2"/>
                </svg>
              </div>
              <div className="card-content">
                <h3 className="card-label">Percentile Range</h3>
                <p className="card-value">{result.percentileRange}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="info-section" role="complementary" aria-label="Important Information">
        <div className="info-title">
          <svg className="info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 16v-4"/>
            <path d="M12 8h.01"/>
          </svg>
          Important Information
        </div>
        <div className="info-text">
          <p>• This prediction is based on historical JEE data and trends</p>
          <p>• Actual results may vary depending on various factors</p>
          <p>• Use this as a reference point for your preparation</p>
          <p>• The data is updated based on the latest JEE patterns</p>
        </div>
      </div>
    </div>
  )
}
