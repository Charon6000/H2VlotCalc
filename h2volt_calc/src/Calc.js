import './NavBar.css'
function NavBar({
  user_type,
  region,
  way_to_tell_cost,
  resident_number,
  period,
  consumption,
  cost_brutto,
  surface_area,
  panels_orientation,
  roof_type,
  roof_placement,
  roof_angle,
  panel_name,
  bmodify,
  panels_count,
  inwerter_type,
}) {

  
  return (
    <div id='calc'>
        <p>{user_type}</p>
        <p>{region}</p>
        <p>{way_to_tell_cost}</p>
        <p>{resident_number}</p>
        <p>{period}</p>
        <p>{consumption}</p>
        <p>{cost_brutto}</p>
        <p>{surface_area}</p>
        <p>{panels_orientation}</p>
        <p>{roof_type}</p>
        <p>{roof_placement}</p>
        <p>{roof_angle}</p>
        <p>{panel_name}</p>
        <p>{bmodify}</p>
        <p>{panels_count}</p>
        <p>{inwerter_type}</p>
    </div>
  );
}

export default NavBar;
