



import MultiInput from './MultiInput';
import { dropdownData } from '../Data/JobsData';
import { RangeSlider } from '@mantine/core';
import { useState } from 'react';

const SearchBar = () => {
  const [value, setValue] = useState<[number, number]>([20, 80]);

  return (
    <div className="flex items-center gap-3">
      {dropdownData.map((item, index) => (
        <div key={index} className="w-1/5">
          <MultiInput {...item} />
        </div>
      ))}

      <div className="w-1/5">
        <RangeSlider
          value={value}
          onChange={setValue}
          min={0}
          max={100}
          color="brightSun.4"
        />

        <div className="flex justify-between mt-2 text-sm text-mine-shaft-300">
          <span>{value[0]} LPA</span>
          <span>{value[1]} LPA</span>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
