import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { UserPlus } from 'lucide-react';
import { getMembers } from '../../api/members.api';
import { useAssignMember, useUnassignMember } from '../../hooks/useCards';
import Popover from '../ui/Popover';
import type { Member } from '../../types';

interface CardMembersProps {
    boardId: string;
    cardId: string;
    activeMembers: { member: Member; memberId: string }[];
    trigger?: React.ReactNode;
}

const CardMembers: React.FC<CardMembersProps> = ({ boardId, cardId, activeMembers, trigger }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { data: allMembers } = useQuery({ queryKey: ['members'], queryFn: getMembers });

    const assignMutation = useAssignMember(boardId, cardId);
    const unassignMutation = useUnassignMember(boardId, cardId);

    const isActive = (id: string) => activeMembers.some(am => am.member.id === id);

    const toggleMember = (memberId: string) => {
        if (isActive(memberId)) {
            unassignMutation.mutate(memberId);
        } else {
            assignMutation.mutate(memberId);
        }
    };

    return (
        <div className="relative">
            {trigger ? (
                <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                    {trigger}
                </div>
            ) : (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-full text-left px-3 py-1.5 bg-black/5 hover:bg-black/10 rounded-[4px] text-sm font-medium flex items-center gap-2 transition-colors mb-2"
                >
                    <UserPlus size={16} />
                    <span>Members</span>
                </button>
            )}

            {isOpen && (
                <Popover title="Members" onClose={() => setIsOpen(false)}>
                    <div className="space-y-1">
                        {allMembers?.map((member) => (
                            <div
                                key={member.id}
                                onClick={() => toggleMember(member.id)}
                                className="flex items-center gap-3 p-2 rounded hover:bg-black/5 cursor-pointer"
                            >
                                <img src={member.avatarUrl || ''} alt="" className="w-8 h-8 rounded-full" />
                                <span className="text-sm font-medium flex-1">{member.name}</span>
                                {isActive(member.id) && <div className="w-2 h-2 rounded-full bg-trello-blue" />}
                            </div>
                        ))}
                    </div>
                </Popover>
            )}
        </div>
    );
};

export default CardMembers;
