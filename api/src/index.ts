// api/src/index.ts
import express, { Request, Response } from 'express';
import cors from 'cors';
import { processGraphData } from './graphProcessor';
import { ApiResponse } from './types'; 

const app = express();

app.use(cors({
  origin: '*', 
  methods: ['POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3001;

app.post('/bfhl', (req: Request, res: Response) => {
  const { data } = req.body;

  if (!data || !Array.isArray(data)) {
    return res.status(400).json({ error: "Invalid input" });
  }
  
  
  const result = processGraphData(data);

  // Construct the response explicitly using the ApiResponse type
  const response: ApiResponse = {
    user_id: "ShubhGupta_24012004", 
    email_id: "sg7148@srmist.edu.in",
    college_roll_number: "RA2311003030564", 
    hierarchies: result.hierarchies,
    invalid_entries: result.invalid_entries,
    duplicate_edges: result.duplicate_edges,
    summary: result.summary,
  };
  
  return res.status(200).json(response);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});