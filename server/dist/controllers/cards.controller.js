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
exports.filterCards = exports.searchCards = exports.deleteChecklistItem = exports.updateChecklistItem = exports.addChecklistItem = exports.unassignMember = exports.assignMember = exports.removeLabel = exports.addLabel = exports.deleteCard = exports.moveCard = exports.updateCard = exports.getCard = exports.createCard = void 0;
const cardsService = __importStar(require("../services/cards.service"));
const createCard = async (req, res, next) => {
    try {
        const card = await cardsService.createCard(req.body);
        res.status(201).json({ data: card });
    }
    catch (error) {
        next(error);
    }
};
exports.createCard = createCard;
const getCard = async (req, res, next) => {
    try {
        const card = await cardsService.getCardById(req.params.id);
        res.json({ data: card });
    }
    catch (error) {
        next(error);
    }
};
exports.getCard = getCard;
const updateCard = async (req, res, next) => {
    try {
        const card = await cardsService.updateCard(req.params.id, req.body);
        res.json({ data: card });
    }
    catch (error) {
        next(error);
    }
};
exports.updateCard = updateCard;
const moveCard = async (req, res, next) => {
    try {
        const { listId, position } = req.body;
        const card = await cardsService.moveCard(req.params.id, listId, position);
        res.json({ data: card });
    }
    catch (error) {
        next(error);
    }
};
exports.moveCard = moveCard;
const deleteCard = async (req, res, next) => {
    try {
        await cardsService.deleteCard(req.params.id);
        res.json({ message: 'Card deleted successfully' });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteCard = deleteCard;
// Labels
const addLabel = async (req, res, next) => {
    try {
        const label = await cardsService.addLabel(req.params.id, req.body.labelId);
        res.status(201).json({ data: label });
    }
    catch (error) {
        next(error);
    }
};
exports.addLabel = addLabel;
const removeLabel = async (req, res, next) => {
    try {
        await cardsService.removeLabel(req.params.id, req.params.labelId);
        res.json({ message: 'Label removed from card' });
    }
    catch (error) {
        next(error);
    }
};
exports.removeLabel = removeLabel;
// Members
const assignMember = async (req, res, next) => {
    try {
        const member = await cardsService.assignMember(req.params.id, req.body.memberId);
        res.status(201).json({ data: member });
    }
    catch (error) {
        next(error);
    }
};
exports.assignMember = assignMember;
const unassignMember = async (req, res, next) => {
    try {
        await cardsService.unassignMember(req.params.id, req.params.memberId);
        res.json({ message: 'Member unassigned from card' });
    }
    catch (error) {
        next(error);
    }
};
exports.unassignMember = unassignMember;
// Checklist
const addChecklistItem = async (req, res, next) => {
    try {
        const item = await cardsService.addChecklistItem(req.params.id, req.body);
        res.status(201).json({ data: item });
    }
    catch (error) {
        next(error);
    }
};
exports.addChecklistItem = addChecklistItem;
const updateChecklistItem = async (req, res, next) => {
    try {
        const item = await cardsService.updateChecklistItem(req.params.itemId, req.body);
        res.json({ data: item });
    }
    catch (error) {
        next(error);
    }
};
exports.updateChecklistItem = updateChecklistItem;
const deleteChecklistItem = async (req, res, next) => {
    try {
        await cardsService.deleteChecklistItem(req.params.itemId);
        res.json({ message: 'Checklist item deleted' });
    }
    catch (error) {
        next(error);
    }
};
exports.deleteChecklistItem = deleteChecklistItem;
// Search & Filter
const searchCards = async (req, res, next) => {
    try {
        const { q, boardId } = req.query;
        const cards = await cardsService.searchCards(q, boardId);
        res.json({ data: cards });
    }
    catch (error) {
        next(error);
    }
};
exports.searchCards = searchCards;
const filterCards = async (req, res, next) => {
    try {
        const { boardId, labelId, memberId, overdue } = req.query;
        const cards = await cardsService.filterCards({
            boardId: boardId,
            labelId: labelId,
            memberId: memberId,
            overdue: overdue === 'true',
        });
        res.json({ data: cards });
    }
    catch (error) {
        next(error);
    }
};
exports.filterCards = filterCards;
//# sourceMappingURL=cards.controller.js.map