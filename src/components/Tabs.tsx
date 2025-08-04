import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Tab } from '@mui/material'
import { ReactNode, useState } from 'react'

type Props = {
  tabLabels: { Icon: ReactNode; label: string }[]
  tabContents: ReactNode[]
}

const Tabs = ({ tabContents, tabLabels }: Props) => {
  const [value, setValue] = useState('0')

  const handleChange = (event: any, newValue: any) => {
    setValue(newValue)
  }

  return (
    <TabContext value={value}>
      <TabList onChange={handleChange} sx={{ mx: '20px' }}>
        {tabLabels.map((item, index) => (
          <Tab
            sx={{ border: 'none' }}
            key={`${item.label}-${index}`}
            className={`${
              value == index.toString()
                ? 'text-white bg-[#8C57FF] capitalize text-[15px] font-medium rounded-t-md border-none '
                : 'text-inherit font-normal border-none hover:border-none'
            }`}
            label={
              <span className='flex gap-2 capitalize items-center border-none'>
                {item.Icon}
                {item.label}
              </span>
            }
            value={index.toString()}
          />
        ))}
      </TabList>

      {tabContents.map((item, index) => (
        <TabPanel value={index.toString()}>{item}</TabPanel>
      ))}
    </TabContext>
  )
}

export default Tabs
