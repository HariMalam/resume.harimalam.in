type SkillChipProps = {
    name: string;
    iconUrl: string;
};

export const SkillChip: React.FC<SkillChipProps> = ({ name, iconUrl }) => (
    <span className="inline-flex items-center bg-gray-100 text-gray-800 text-sm font-medium px-2.5 py-0.5 rounded-md border border-gray-200 shadow-sm transition-transform transform hover:scale-105">
        <img src={iconUrl} alt={`${name} logo`} className="w-4 h-4 mr-1.5" />
        {name}
    </span>
);
