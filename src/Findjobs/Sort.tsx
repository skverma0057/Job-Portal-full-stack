
import { useState } from 'react';
import { Combobox, useCombobox, UnstyledButton } from '@mantine/core';
import { IconAdjustmentsAlt } from '@tabler/icons-react';

const opt = [
  'Relevance',
  'Most Recent',
  'Salary (Low to High)',
  'Salary (High to Low)',
];

const Sort = () => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const combobox = useCombobox({
    onDropdownClose: () => combobox.resetSelectedOption(),
  });

  const options = opt.map((item) => (
    <Combobox.Option
      className="!text-sm"
      value={item}
      key={item}
    >
      {item}
    </Combobox.Option>
  ));

  return (
    <Combobox
      store={combobox}
      width={200}
      position="bottom-start"
      withinPortal={false}
      onOptionSubmit={(val) => {
        setSelectedItem(val);
        combobox.closeDropdown();
      }}
    >
      <Combobox.Target>
        <UnstyledButton
          onClick={() => combobox.toggleDropdown()}
          className="cursor-pointer border border-bright-sun-400 text-sm flex items-center gap-2 rounded-xl px-2 py-1"
        >
          {selectedItem || 'Sort By'}
          <IconAdjustmentsAlt
            className="h-5 w-5 text-bright-sun-400"
            stroke={2}
          />
        </UnstyledButton>
      </Combobox.Target>

      <Combobox.Dropdown>
        <Combobox.Options>
          {options}
        </Combobox.Options>
      </Combobox.Dropdown>
    </Combobox>
  );
};

export default Sort;
