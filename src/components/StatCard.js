
// import PropTypes from 'prop-types';

// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';

// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';




// function AreaGradient({ color, id }) {
//   return (
//     <defs>
//       <linearGradient id={id} x1="50%" y1="0%" x2="50%" y2="100%">
//         <stop offset="0%" stopColor={color} stopOpacity={0.3} />
//         <stop offset="100%" stopColor={color} stopOpacity={0} />
//       </linearGradient>
//     </defs>
//   );
// }

// AreaGradient.propTypes = {
//   color: PropTypes.string.isRequired,
//   id: PropTypes.string.isRequired,
// };

// function StatCard({ title, value, interval, }) {







//   return (
//     <Card  sx={{ height: '100%', flexGrow: 1,}}  >
//       <CardContent>
        // <Typography component="h2" variant="subtitle2" gutterBottom>
        //   {title}
        // </Typography>
//         <Stack
//           direction="column"
//           sx={{ justifyContent: 'space-between', flexGrow: '1', gap: 1 }}
//         >
//           <Stack sx={{ justifyContent: 'space-between' }}>
//             <Stack
//               direction="row"
//               sx={{ justifyContent: 'space-between', alignItems: 'center' }}
//             >
//               <Typography variant="h4" component="p">
//                 {value}
//               </Typography>
//               {/* <Chip size="small" /> */}
//             </Stack>
//             <Typography variant="caption" sx={{ color: 'text.secondary' }}>
//               {interval}
//             </Typography>
//           </Stack>
//           {/* <Box sx={{ width: '100%', height: 50 }}>
//             <SparkLineChart
//               colors={[chartColor]}
//               data={data}
//               area
//               showHighlight
//               showTooltip
//               xAxis={{
//                 scaleType: 'band',
//                 data: daysInWeek, // Use the correct property 'data' for xAxis
//               }}
//               sx={{
//                 [`& .${areaElementClasses.root}`]: {
//                   fill: `url(#area-gradient-${value})`,
//                 },
//               }}
//             >
//               <AreaGradient color={chartColor} id={`area-gradient-${value}`} />
//             </SparkLineChart>
//           </Box> */}
//         </Stack>
//       </CardContent>
//     </Card>
//   );
// }

// StatCard.propTypes = {
//   data: PropTypes.arrayOf(PropTypes.number).isRequired,
//   interval: PropTypes.string.isRequired,
//   title: PropTypes.string.isRequired,
//   trend: PropTypes.oneOf(['down', 'neutral', 'up']).isRequired,
//   value: PropTypes.string.isRequired,
// };

// export default StatCard;

import PropTypes from 'prop-types';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

function AreaGradient({ color, id }) {
  return (
    <defs>
      <linearGradient id={id} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity={0.3} />
        <stop offset="100%" stopColor={color} stopOpacity={0} />
      </linearGradient>
    </defs>
  );
}

AreaGradient.propTypes = {
  color: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
};

function StatCard({ title, value, interval ,onClick }) {
  return (
    <Paper
     onClick={onClick}
      elevation={3} // similar to Card's default shadow
      sx={{ height: '100%', flexGrow: 1, p: 2, cursor: 'pointer', // show pointer on hover
        '&:hover': { boxShadow: 6 }, }}
      
    >
      <Stack direction="column" sx={{ justifyContent: 'space-between', flexGrow: 1, gap: 1 }}>
        <Stack>
                  <Typography component="h2" variant="subtitle2" gutterBottom>
          {title}
        </Typography>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h4" component="p">
              {value}
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {interval}
          </Typography>
        </Stack>
      </Stack>
    </Paper>
  );
}

StatCard.propTypes = {
  interval: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
};

export default StatCard;
