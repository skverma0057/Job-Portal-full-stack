// import { IconSearch } from '@tabler/icons-react';
// import { useEffect, useState } from 'react';
// import { CheckIcon, Combobox, Group, Pill, PillsInput, useCombobox } from '@mantine/core';



// const MultiInput=(props:any)=> {
//   useEffect(()=>{
//     setData(props.options);

//   },[])
//   const combobox = useCombobox({
//     onDropdownClose: () => combobox.resetSelectedOption(),
//     onDropdownOpen: () => combobox.updateSelectedOptionIndex('active'),
//   });

//   const [search, setSearch] = useState('');
//   const [data, setData] = useState<string[]>([]);
//   const [value, setValue] = useState<string[]>([]);

//   const exactOptionMatch = data.some((item) => item === search);

//   const handleValueSelect = (val: string) => {
//     setSearch('');

//     if (val === '$create') {
//       setData((current) => [...current, search]);
//       setValue((current) => [...current, search]);
//     } else {
//       setValue((current) =>
//         current.includes(val) ? current.filter((v) => v !== val) : [...current, val]
//       );
//     }
//   };

//   const handleValueRemove = (val: string) =>
//     setValue((current) => current.filter((v) => v !== val));

//   const values = value.slice(0,1)
// .map((item) => (
//   <Pill key={item} withRemoveButton onRemove={() => handleValueRemove(item)}>
//     {item}
//   </Pill>
// ))

//   const options = data.filter((item) => item.toLowerCase().includes(search.trim().toLowerCase())).map((item) => (
//   <Combobox.Option value={item} key={item} active={value.includes(item)}>
//     <Group gap="sm">
//       <Checkbox size='xs' color='brightSun.4'
//         checked={value.includes(item)}
//         onChange={() => {}}
//         aria-hidden
//         tabIndex={-1}
//         style={{ pointerEvents: 'none' }}
//       />
//       <span className='text-mine-shaft-300'>{item}</span>
//     </Group>
//   </Combobox.Option>
// ));

  

//   return (
//     <Combobox store={combobox} onOptionSubmit={handleValueSelect} withinPortal={false}>
//       <Combobox.DropdownTarget>
//         <PillsInput variant='unstyled'  rightSection={<Combobox.Chevron />} onClick={() => combobox.openDropdown()} leftSection={
//             <div className='text-bright-sun-400 p-1 bg-mine-shaft-900 rounded-full mr-1'><IconSearch stroke={2} /></div>
//         }>
//           <Pill.Group>
//             {value.length>0? (<>{value}
//             {value.length > 1 && (
//              <Pill>+{value.length - 1)} more</Pill>
//             )}
//           </>
//         ) : (
//           <Input.Placeholder className = "text-mine-shaft-200">Job Title</Input.Placeholder>
//         )}

        
//             </Pill.Group>         
         
      
//     </PillsInput>
//         </PillsInput>
//       </Combobox.DropdownTarget>

//       <Combobox.Dropdown>
//         <Combobox.Search
//   value={search}
//   onChange={(event) => setSearch(event.currentTarget.value)}
//   placeholder="Search groceries"
// />
//         <Combobox.Options>
//           {options}

//           {!exactOptionMatch && search.trim().length > 0 && (
//             <Combobox.Option value="$create">+ Create {search}</Combobox.Option>
//           )}

//           {exactOptionMatch && search.trim().length > 0 && options.length === 0 && (
//             <Combobox.Empty>Nothing found</Combobox.Empty>
//           )}
//         </Combobox.Options>
//       </Combobox.Dropdown>
//     </Combobox>
//   );
// }

// export default MultiInput;











import { IconSearch } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import {
  Checkbox,
  Combobox,
  Group,
  Pill,
  PillsInput,
  useCombobox,
} from '@mantine/core';
import { dropdownData } from '../Data/JobsData';

// Dropdown data
// export const dropdownData = [
//   {
//     title: 'Job Title',
//     options: [
//       'Java Developer',
//       'React Developer',
//       'Spring Boot Developer',
//       'Full Stack Developer',
//     ],
//   },
//   {
//     title: 'Location',
//     options: [
//       'Bangalore',
//       'Chennai',
//       'Hyderabad',
//       'Pune',
//     ],
//   },
//   {
//     title: 'Experience',
//     options: [
//       'Fresher',
//       '1 Year',
//       '2 Years',
//       '3 Years',
//     ],
//   },
// ];

interface MultiInputProps {
  title: string;
  options: string[];
}

const MultiInput = ({ title, options: initialOptions }: MultiInputProps) => {
  const [search, setSearch] = useState('');
  const [data, setData] = useState<string[]>(initialOptions);
  const [value, setValue] = useState<string[]>([]);

  useEffect(() => {
    setData(initialOptions);
  }, [initialOptions]);

  const combobox = useCombobox({
    onDropdownClose: () => {
      combobox.resetSelectedOption();
    },
    onDropdownOpen: () => {
      combobox.updateSelectedOptionIndex('active');
    },
  });

  const exactOptionMatch = data.some(
    (item) => item.toLowerCase() === search.trim().toLowerCase()
  );

  // Select or create option
  const handleValueSelect = (val: string) => {
    if (val === '$create') {
      const newValue = search.trim();

      if (!newValue || exactOptionMatch) return;

      setData((current) => [...current, newValue]);
      setValue((current) => [...current, newValue]);
    } else {
      setValue((current) =>
        current.includes(val)
          ? current.filter((v) => v !== val)
          : [...current, val]
      );
    }

    setSearch('');
  };

  // Remove selected option
  const handleValueRemove = (val: string) => {
    setValue((current) => current.filter((v) => v !== val));
  };

  // Display selected values
  const values = value.slice(0, 1).map((item) => (
    <Pill
      key={item}
      withRemoveButton
      onRemove={() => handleValueRemove(item)}
    >
      {item}
    </Pill>
  ));

  // Filter dropdown options
  const filteredOptions = data
    .filter((item) =>
      item.toLowerCase().includes(search.trim().toLowerCase())
    )
    .map((item) => (
      <Combobox.Option
        value={item}
        key={item}
        active={value.includes(item)}
      >
        <Group gap="sm">
          <Checkbox
            size="xs"
            color="brightSun.4"
            checked={value.includes(item)}
            readOnly
            aria-hidden
            tabIndex={-1}
            style={{ pointerEvents: 'none' }}
          />

          <span className="text-mine-shaft-300">
            {item}
          </span>
        </Group>
      </Combobox.Option>
    ));

  return (
    <Combobox
      store={combobox}
      onOptionSubmit={handleValueSelect}
      withinPortal={false}
    >
      <Combobox.DropdownTarget>
        <PillsInput
          variant="unstyled"
          rightSection={<Combobox.Chevron />}
          onClick={() => combobox.openDropdown()}
          leftSection={
            <div className="text-bright-sun-400 p-1 bg-mine-shaft-900 rounded-full mr-1">
              <IconSearch stroke={2} />
            </div>
          }
        >
          <Pill.Group>
            {values}

            {value.length > 1 && (
              <Pill>
                +{value.length - 1} more
              </Pill>
            )}

            <Combobox.EventsTarget>
              <PillsInput.Field
                placeholder={value.length === 0 ? title : ''}
                value={search}
                onChange={(event) => {
                  setSearch(event.currentTarget.value);
                  combobox.openDropdown();
                  combobox.updateSelectedOptionIndex();
                }}
                onFocus={() => combobox.openDropdown()}
                onKeyDown={(event) => {
                  if (event.key === 'Backspace' && search === '') {
                    handleValueRemove(value[value.length - 1]);
                  }

                  if (event.key === 'Enter') {
                    event.preventDefault();
                  }
                }}
              />
            </Combobox.EventsTarget>
          </Pill.Group>
        </PillsInput>
      </Combobox.DropdownTarget>

      <Combobox.Dropdown>
        <Combobox.Search
          value={search}
          onChange={(event) => {
            setSearch(event.currentTarget.value);
            combobox.updateSelectedOptionIndex();
          }}
          placeholder={`Search ${title}`}
        />

        <Combobox.Options>
          {filteredOptions}

          {!exactOptionMatch && search.trim().length > 0 && (
            <Combobox.Option value="$create">
              + Create {search}
            </Combobox.Option>
          )}

          {filteredOptions.length === 0 &&
            (exactOptionMatch || search.trim().length === 0) && (
              <Combobox.Empty>
                Nothing found
              </Combobox.Empty>
            )}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default MultiInput;

