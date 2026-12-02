import departments from "./colombiaDepartmentsSvg";

function ColombiaGeographicSvg() {
  return (
    <svg
      className="fiber-map__geographic"
      viewBox="0 0 471.66 511.06"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g className="fiber-map__departments">
        {departments.map((department) => (
          <path
            key={department.code}
            d={department.path}
            data-department={department.name}
          />
        ))}
      </g>
    </svg>
  );
}

export default ColombiaGeographicSvg;
