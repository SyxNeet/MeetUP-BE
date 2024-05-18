import isEqual from 'lodash/isEqual';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { Card, Button, Container, Typography } from '@mui/material';
import {
    DataGrid,
    GridColDef,
    GridActionsCellItem,
    GridToolbarContainer,
    GridRowSelectionModel,
    GridToolbarQuickFilter,
    GridColumnVisibilityModel,
} from '@mui/x-data-grid';
// ----------------------------------------------------------------------

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { useBoolean } from 'src/hooks/use-boolean';

import { useGetTours } from 'src/api/tour';
import { useTranslate } from 'src/locales';
// ----------------------------------------------------------------------

import Iconify from 'src/components/iconify';
import { useSnackbar } from 'src/components/snackbar';
import EmptyContent from 'src/components/empty-content';
import { useSettingsContext } from 'src/components/settings';
import { ConfirmDialog } from 'src/components/custom-dialog';
import CustomBreadcrumbs from 'src/components/custom-breadcrumbs';

import { ITourTableFilters } from 'src/types/tour';
import { IProductItem, IProductTableFilters, IProductTableFilterValue } from 'src/types/product';

// ----------------------------------------------------------------------

import { RenderCellPublish, RenderCellNameImage } from '../tour-table-row';
import VendorTableFiltersResult from '../../vendor/vendor-table-filters-result';
import {
    RenderCellPrice,
    RenderCellNumber,
} from '../../vendor/vendor-table-row';

// ----------------------------------------------------------------------

const HIDE_COLUMNS = {
    category: false,
};

const HIDE_COLUMNS_TOGGLABLE = ['category', 'actions'];

// ----------------------------------------------------------------------

export default function TourListView() {
    const { t } = useTranslate();

    const { enqueueSnackbar } = useSnackbar();

    const confirmRows = useBoolean();

    const router = useRouter();

    const settings = useSettingsContext();

    const [tableData, setTableData] = useState<IProductItem[]>([]);


    const defaultFilters: ITourTableFilters = useMemo(() => ({
        page: 1,
        stock: [],
        limit: 10,
        publish: [],

    }),
        []
    );

    const [filters, setFilters] = useState(defaultFilters);
    console.log('filters', filters);
    const { tours, count, toursLoading } = useGetTours(filters);

    const [selectedRowIds, setSelectedRowIds] = useState<GridRowSelectionModel>([]);

    const [columnVisibilityModel, setColumnVisibilityModel] = useState<GridColumnVisibilityModel>(
        HIDE_COLUMNS
    );
    useEffect(() => {
        if (tours.length) {
            setTableData(tours);
        }
    }, [tours]);

    const dataFiltered = applyFilter({
        inputData: tableData,
        filters,
    });

    const canReset = !isEqual(defaultFilters, filters);

    const handleFilters = useCallback((name: string, value: IProductTableFilterValue) => {
        setFilters((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    }, []);

    const handleResetFilters = useCallback(() => {
        setFilters(defaultFilters);
    }, [defaultFilters]);

    const handleDeleteRow = useCallback(
        (id: string) => {
            const deleteRow = tableData.filter((row) => row.id !== id);

            enqueueSnackbar('Delete success!');

            setTableData(deleteRow);
        },
        [enqueueSnackbar, tableData]
    );

    const handleDeleteRows = useCallback(() => {
        const deleteRows = tableData.filter((row) => !selectedRowIds.includes(row.id));

        enqueueSnackbar('Delete success!');

        setTableData(deleteRows);
    }, [enqueueSnackbar, selectedRowIds, tableData]);

    const handleEditRow = useCallback(
        (id: string) => {
            router.push(paths.dashboard.tour.edit(id));
        },
        [router]
    );

    // const handleViewRow = useCallback(
    //     (id: string) => {
    //         router.push(paths.dashboard.vendor.tour.details(vendorId, id));
    //     },
    //     [router, vendorId]
    // );

    const columns: GridColDef[] = [
        // {
        //   field: 'category',
        //   headerName: 'Category',
        //   filterable: false,
        // },
        // {
        //     field: 'stt',
        //     headerName: 'STT',
        //     flex: 1,
        //     maxWidth: 50,
        //     hideable: false,
        //     renderCell: (params) => <RenderCellNumber params={params?.row?.stt} />,
        // },
        {
            field: 'name',
            headerName: t('tour_name'),
            flex: 1,
            minWidth: 360,
            hideable: false,
            renderCell: (params) => <RenderCellNameImage params={params} />,
        },
        {
            field: 'tour_sales',
            headerName: t('tour_sales'),
            width: 160,
            renderCell: (params) => <RenderCellPrice params={params?.row?.tour_sales} />,
        },
        {
            field: 'sales',
            headerName: t('cout_sale'),
            width: 160,
            renderCell: (params) => <RenderCellNumber params={params?.row?.sales} />,
        },
        {
            field: 'status',
            headerName: t('status'),
            width: 110,
            // type: 'singleSelect',
            // editable: true,
            // valueOptions: PUBLISH_OPTIONS,
            renderCell: (params) => <RenderCellPublish params={params} />,
        },
        {
            type: 'actions',
            field: 'actions',
            headerName: ' ',
            align: 'right',
            headerAlign: 'right',
            width: 80,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            getActions: (params) => [
                // <GridActionsCellItem
                //     showInMenu
                //     icon={<Iconify icon="solar:eye-bold" />}
                //     label="View"
                //     onClick={() => handleViewRow(params.row.id)}
                // />,
                <GridActionsCellItem
                    showInMenu
                    icon={<Iconify icon="solar:pen-bold" />}
                    label="Edit"
                    onClick={() => handleEditRow(params.row.id)}
                />,
                <GridActionsCellItem
                    showInMenu
                    icon={<Iconify icon="solar:trash-bin-trash-bold" />}
                    label="Delete"
                    onClick={() => {
                        handleDeleteRow(params.row.id);
                    }}
                    sx={{ color: 'error.main' }}
                />,
            ],
        },
    ];

    const getTogglableColumns = () =>
        columns
            .filter((column) => !HIDE_COLUMNS_TOGGLABLE.includes(column.field))
            .map((column) => column.field);

    return (
        <>
            <Container
                maxWidth={settings.themeStretch ? false : 'lg'}
                sx={{
                    mt: 3,
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '786px',
                    px: '0px !important'
                }}
            >
                <CustomBreadcrumbs
                    heading="Tour"
                    links={[{ name: 'Dashboard', href: paths.dashboard.root }, { name: 'Tour' }]}
                    action={
                        <Button
                            component={RouterLink}
                            href={paths.dashboard.tour.new}
                            variant="contained"
                            startIcon={<Iconify icon="mingcute:add-line" />}
                        >
                            {t('add')}
                        </Button>
                    }
                    sx={{
                        mb: {
                            xs: 3,
                            md: 5,
                        },
                    }}
                />
                <Card
                    sx={{
                        height: { xs: 800, md: 2 },
                        flexGrow: { md: 1 },
                        display: { md: 'flex' },
                        flexDirection: { md: 'column' },
                    }}
                >
                    <Typography variant="h6" sx={{ p: 3 }}>
                        {`${t('lists')} ${t('tour_noCase')} (${count})`}
                    </Typography>
                    <DataGrid
                        // checkboxSelection
                        disableRowSelectionOnClick
                        rows={dataFiltered}
                        columns={columns}
                        loading={toursLoading}
                        getRowHeight={() => 'auto'}
                        pageSizeOptions={[5, 10, 25]}
                        initialState={{
                            pagination: {
                                paginationModel: { pageSize: 10 },
                            },
                        }}
                        onRowSelectionModelChange={(newSelectionModel) => {
                            setSelectedRowIds(newSelectionModel);
                        }}
                        columnVisibilityModel={columnVisibilityModel}
                        onColumnVisibilityModelChange={(newModel) => setColumnVisibilityModel(newModel)}
                        slots={{
                            toolbar: () => (
                                <>
                                    <GridToolbarContainer>
                                        <GridToolbarQuickFilter sx={{
                                            flex: 1
                                        }} />

                                        {/* <Stack
                                            spacing={1}
                                            flexGrow={1}
                                            direction="row"
                                            alignItems="center"
                                            justifyContent="flex-end"
                                        >
                                            {!!selectedRowIds.length && (
                                                <Button
                                                    size="small"
                                                    color="error"
                                                    startIcon={<Iconify icon="solar:trash-bin-trash-bold" />}
                                                    onClick={confirmRows.onTrue}
                                                >
                                                    Delete ({selectedRowIds.length})
                                                </Button>
                                            )}

                                            <GridToolbarColumnsButton />
                                            <GridToolbarFilterButton />
                                            <GridToolbarExport />
                                        </Stack> */}
                                    </GridToolbarContainer>

                                    {canReset && (
                                        <VendorTableFiltersResult
                                            filters={filters}
                                            onFilters={handleFilters}
                                            onResetFilters={handleResetFilters}
                                            results={dataFiltered.length}
                                            sx={{ p: 2.5, pt: 0 }}
                                        />
                                    )}
                                </>
                            ),
                            noRowsOverlay: () => <EmptyContent title="No Data" />,
                            noResultsOverlay: () => <EmptyContent title="No results found" />,
                        }}
                        slotProps={{
                            columnsPanel: {
                                getTogglableColumns,
                            },
                        }}
                    />
                </Card>
            </Container>

            <ConfirmDialog
                open={confirmRows.value}
                onClose={confirmRows.onFalse}
                title="Delete"
                content={
                    <>
                        Are you sure want to delete <strong> {selectedRowIds.length} </strong> items?
                    </>
                }
                action={
                    <Button
                        variant="contained"
                        color="error"
                        onClick={() => {
                            handleDeleteRows();
                            confirmRows.onFalse();
                        }}
                    >
                        Delete
                    </Button>
                }
            />
        </>
    );
}

// ----------------------------------------------------------------------

function applyFilter({
    inputData,
    filters,
}: {
    inputData: IProductItem[];
    filters: IProductTableFilters;
}) {
    const { stock, publish } = filters;

    if (stock.length) {
        inputData = inputData.filter((product) => stock.includes(product.inventoryType));
    }

    if (publish.length) {
        inputData = inputData.filter((product) => publish.includes(product.publish));
    }

    return inputData;
}
