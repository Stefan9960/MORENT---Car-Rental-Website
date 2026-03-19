import { PieChart } from '@mui/x-charts/PieChart';
import { useDrawingArea } from '@mui/x-charts/hooks';
import { styled } from '@mui/material/styles';

const data = [
    { value: 3, label: 'Sport' },
    { value: 8, label: 'SUV' },
    { value: 22, label: 'Sedan' },
    { value: 2, label: 'Hatchback' },
    { value: 1, label: 'Coupe' },
];

const size = {
    width: 230,
    height: 200,
};

const StyledText = styled('text')(({ theme }) => ({
    fill: theme.palette.text.primary,
    textAnchor: 'middle',
    dominantBaseline: 'central',
    fontSize: 20,
}));

function PieCenterLabel({ children }) {
    const { width, height, left, top } = useDrawingArea();
    return (
    <StyledText x={left + width / 2} y={top + height / 2}>
        {children}
    </StyledText>
    );
}

export default function PieChartWithCenterLabel() {
    return (
    <PieChart series={[{ data, innerRadius: 80,paddingAngle:7 }]} {...size}>
        <PieCenterLabel>Car Rental(36)</PieCenterLabel>
    </PieChart>
    );
}