"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const boards_routes_1 = __importDefault(require("./routes/boards.routes"));
const lists_routes_1 = __importDefault(require("./routes/lists.routes"));
const cards_routes_1 = __importDefault(require("./routes/cards.routes"));
const members_routes_1 = __importDefault(require("./routes/members.routes"));
const labels_routes_1 = __importDefault(require("./routes/labels.routes"));
const errorHandler_1 = require("./middleware/errorHandler");
dotenv_1.default.config();
const app = (0, express_1.default)();
// Middleware
app.use((0, helmet_1.default)());
app.use((0, morgan_1.default)('dev'));
app.use((0, cors_1.default)({ origin: process.env.CLIENT_URL }));
app.use(express_1.default.json());
// Routes
app.use('/api/v1/boards', boards_routes_1.default);
app.use('/api/v1/lists', lists_routes_1.default);
app.use('/api/v1/cards', cards_routes_1.default);
app.use('/api/v1/members', members_routes_1.default);
app.use('/api/v1/labels', labels_routes_1.default);
// Global Error Handler
app.use(errorHandler_1.errorHandler);
const PORT = process.env.PORT || 3001;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server is running on http://localhost:${PORT}`);
    });
}
exports.default = app;
//# sourceMappingURL=app.js.map