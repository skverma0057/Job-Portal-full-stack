// import MultiInput from './MultiInput';
import MultiInput from '../Findjobs/MultiInput';
import { searchFields } from '../Data/TalentData';
import { RangeSlider } from '@mantine/core';
import { useState } from 'react';
import { IconUserCircle } from '@tabler/icons-react';
import { Input } from '@mantine/core';





const SearchBar = () => {
  const [value, setValue] = useState<[number, number]>([1, 100]);

  return (
    <div className="flex items-center  px-5 py-8 items-center !text-mine-shaft-100">
        <div className='flex  items-center'>
            <div className='text-bright-sun-400  bg-mine-shaft-900 rounded-full p-1 mr-2'>
                <IconUserCircle size={20}/>
            </div>

            <Input className='[&_input]:!placeholder-mine-shaft-300' variant='unstyled' placeholder="Talent-Name" />

        </div>
      { searchFields.map((item, index) => (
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
