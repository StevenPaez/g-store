import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
const app = express();
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());
app.get('/health', (req, res) => {
    res.json({ success: true, message: 'API is healthy' });
});
// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
export default app;
//# sourceMappingURL=app.js.map