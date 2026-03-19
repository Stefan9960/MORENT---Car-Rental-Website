import { BarChart } from '@mui/x-charts/BarChart';
import { useState, useEffect, useRef } from "react";

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
const revenue = [50, 70, 80, 65, 100, 80, 70];

export default function Insight() {
    const chartRef = useRef(null);
    const [chartWidth, setChartWidth] = useState(600);

    useEffect(() => {
        const handleResize = () => {
            if (chartRef.current) {
                setChartWidth(chartRef.current.offsetWidth);
            }
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="pt-7 lg:pl-10 pl-4 w-full border-l border-gray-200 shadow-md bg-white lg:pr-11 pr-4">
            <h1 className="text-4xl ml-10 lg:ml-0 pb-8">Insight</h1>

            {/* Chart section */}
            <div className="p-4 lg:p-6 ml-7 lg:ml-0 w-full max-w-[900px]">
                <h2 className="text-xl font-bold mb-4">Revenue</h2>

                <div ref={chartRef} className="w-full">
                    <BarChart
                        xAxis={[{ scaleType: 'band', data: months }]}
                        series={[{ data: revenue }]}
                        width={chartWidth}
                        height={350}
                    />
                </div>
            </div>

            {/* Quarterly Revenue Card */}
            <div className="border  border-gray-200 flex flex-col lg:flex-row mb-6 justify-between mt-5 p-6 rounded-lg w-full max-w-[900px]">
                <div className="ml-5 lg:ml-0">
                    <h1 className="text-xl font-semibold">Quarterly Revenue</h1>
                    <p className="text-gray-600 mt-3">Comparison to Last Year</p>
                </div>

                <p className="font-semibold p-2 border text-[25px] flex justify-center items-center mt-6 lg:mt-0 w-full lg:w-[120px] h-[60px] rounded-lg border-gray-200">
                    123,640
                </p>
            </div>
        </div>
    );
}
