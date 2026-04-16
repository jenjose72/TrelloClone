"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const cardsController = __importStar(require("../controllers/cards.controller"));
const validate_1 = require("../middleware/validate");
const cards_schema_1 = require("../schemas/cards.schema");
const router = (0, express_1.Router)();
// Search & Filter (must be before :id routes)
router.get('/search', cardsController.searchCards);
router.get('/filter', cardsController.filterCards);
// Basic CRUD
router.post('/', (0, validate_1.validate)(cards_schema_1.createCardSchema), cardsController.createCard);
router.get('/:id', (0, validate_1.validate)(cards_schema_1.cardIdSchema), cardsController.getCard);
router.patch('/:id', (0, validate_1.validate)(cards_schema_1.updateCardSchema), cardsController.updateCard);
router.patch('/:id/move', (0, validate_1.validate)(cards_schema_1.moveCardSchema), cardsController.moveCard);
router.delete('/:id', (0, validate_1.validate)(cards_schema_1.cardIdSchema), cardsController.deleteCard);
// Labels
router.post('/:id/labels', (0, validate_1.validate)(cards_schema_1.addLabelSchema), cardsController.addLabel);
router.delete('/:id/labels/:labelId', (0, validate_1.validate)(cards_schema_1.removeLabelSchema), cardsController.removeLabel);
// Members
router.post('/:id/members', (0, validate_1.validate)(cards_schema_1.assignMemberSchema), cardsController.assignMember);
router.delete('/:id/members/:memberId', (0, validate_1.validate)(cards_schema_1.unassignMemberSchema), cardsController.unassignMember);
// Checklist
router.post('/:id/checklist', (0, validate_1.validate)(cards_schema_1.addChecklistItemSchema), cardsController.addChecklistItem);
router.patch('/:id/checklist/:itemId', (0, validate_1.validate)(cards_schema_1.updateChecklistItemSchema), cardsController.updateChecklistItem);
router.delete('/:id/checklist/:itemId', (0, validate_1.validate)(cards_schema_1.deleteChecklistItemSchema), cardsController.deleteChecklistItem);
exports.default = router;
//# sourceMappingURL=cards.routes.js.map