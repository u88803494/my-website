interface PointListProps {
  points: readonly { description: string; title: string }[];
}

const PointList: React.FC<PointListProps> = ({ points }) => (
  <dl className="space-y-6">
    {points.map(({ description, title }) => (
      <div className="sm:grid sm:grid-cols-[14rem_1fr] sm:gap-6" key={title}>
        <dt className="text-base-content mb-1 text-lg font-semibold">{title}</dt>
        <dd>{description}</dd>
      </div>
    ))}
  </dl>
);

export default PointList;
