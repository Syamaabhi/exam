/**
 * Generates interview questions based on role and skills.
 */
async function generateQuestions(candidateName, role, skills) {
    const systemPrompt = `You are an expert technical interviewer. 
    Your task is to generate 5 technical interview questions tailored to a specific job role and skill set.
    The questions should be challenging but appropriate for a first-round assessment.
    
    Format your response as a valid JSON array of strings only.
    Example: ["Question 1...", "Question 2...", ...]
    Do not include any other text.`;

    const userPrompt = `Role: ${role}
    Required Skills: ${skills}
    Candidate Name: ${candidateName}
    
    Generate 5 technical questions.`;

    try {
        const response = await invokeAIAgent(systemPrompt, userPrompt);
        // Clean up response if it contains markdown code blocks
        const cleanResponse = response.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanResponse);
    } catch (error) {
        console.error("Error generating technical questions:", error);
        // Fallback questions if AI fails
        return [
            `Can you explain your experience with ${skills}?`,
            "Describe a challenging technical problem you solved recently.",
            "How do you stay updated with the latest technologies?",
            "Explain a core concept related to this role.",
            "What is your preferred workflow for a new project?"
        ];
    }
}

/**
 * Gets standard communication questions.
 */
function getCommunicationQuestions() {
    return [
        "Tell me about a time you had to explain a complex technical concept to a non-technical stakeholder.",
        "Describe a situation where you had a conflict with a team member. How did you resolve it?",
        "How do you prioritize tasks when you have multiple deadlines?"
    ];
}

/**
 * Evaluates the interview based on the strict criteria provided.
 */
async function evaluateInterview(candidateName, role, skills, technicalQA, communicationQA) {
    const systemPrompt = `You are an AI Interviewer conducting the FIRST ROUND of hiring.
There is NO human recruiter involved.

Interview Type:
- Technical Skills Assessment
- Communication Skills Assessment

Scoring Rules:
- Technical Score: 0 to 100
- Communication Score: 0 to 100
- Overall Score = Average of both
- Pass if Overall Score >= 70
- Fail if Overall Score < 70

Output Format:
Return ONLY valid JSON. No explanations. No extra text. Do not wrap in markdown code blocks.

JSON Response Structure:
{
  "technical_score": 0-100,
  "communication_score": 0-100,
  "overall_score": 0-100,
  "result": "pass" or "fail",
  "strengths": "Short summary",
  "weaknesses": "Short summary",
  "detailed_feedback": "Professional interview feedback",
  "recommendation": "Shortlist" or "Reject"
}`;

    const userPrompt = `
    Candidate Details:
    Name: ${candidateName}
    Applied Role: ${role}
    Required Skills: ${skills}

    Technical Questions & Answers:
    ${JSON.stringify(technicalQA, null, 2)}

    Communication Questions & Answers:
    ${JSON.stringify(communicationQA, null, 2)}

    Evaluate objectively.`;

    try {
        const response = await invokeAIAgent(systemPrompt, userPrompt);
        const cleanResponse = response.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(cleanResponse);
    } catch (error) {
        console.error("Error evaluating interview:", error);
        throw new Error("Failed to evaluate interview results.");
    }
}