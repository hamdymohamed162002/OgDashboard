'use client'
import { Card, CardContent, CardHeader, Grid } from '@mui/material'

type Props = {
  title?: string
  headerContent?: React.ReactNode
  mainContent: React.ReactNode
  cardClassNames?: string
  headerContentContainerClassNames?: string
  headerContainerClassNames?: string
  titleClassNames?: string
}
const CardContentContainer = ({
  title = '',
  mainContent,
  headerContent,
  cardClassNames = '',
  headerContentContainerClassNames = '',
  headerContainerClassNames = '',
  titleClassNames = ''
}: Props) => {
  return (
    <Card variant='outlined' className={`border-transparent w-full ${cardClassNames}`}>
      <Grid item xs={12} className={`flex items-center justify-between pe-4 ${headerContainerClassNames}`}>
        {/* <CardHeader title={title} className={`font-extrabold ${titleClassNames} overflow-ellipsis whitespace-nowrap`} /> */}
        <Grid
          container
          item
          xs={12}
          className={` py-3  ${headerContentContainerClassNames}`}
          gap={2}
        >
          {headerContent}
        </Grid>
      </Grid>
      <CardContent>{mainContent}</CardContent>
    </Card>
  )
}

export default CardContentContainer
