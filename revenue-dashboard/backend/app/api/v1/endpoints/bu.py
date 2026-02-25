from fastapi import APIRouter, Body,Depends,Path,Query
import logging
from sqlalchemy.ext.asyncio import AsyncSession
from .deps import CurrentUser, get_db
from ....services.dim_bu import DimBUService
from ....services.bridge_tbl import FactCustomerProductBUService
from typing import List
from ....schemas.dim_bu import DimBUBase, DimBUCreate,ResponseModel,BUResponse

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/dim", tags=["Business-Units"])


@router.get("/bu-eg", response_model=ResponseModel,response_model_exclude_none=True)
async def get_all_bus( current_user: CurrentUser,db: AsyncSession = Depends(get_db)):
    """
        Retrieve all Business Units.

        - Requires authenticated user.
        - Fetches all BUs from DimBUService.
        - Converts ORM objects into Pydantic response models.
        - Returns standardized ResponseModel.
        - Handles and logs unexpected errors.
        """
    try:
        data = await DimBUService.get_all_bus(db)
        data= [DimBUBase.model_validate(b) for b in data]
        return ResponseModel(status=200, message="Success", data=data)
    except Exception as e:
        logger.error(f"Failed to fetch all BUs: {e}")
        return ResponseModel(status=500, message="Failed to fetch BUs", error=str(e))

@router.get("/bu-dataset", response_model=List[BUResponse])
async def get_distinct_business_units(
        current_user: CurrentUser, db: AsyncSession = Depends(get_db)
):
    """
       Retrieve distinct Business Units from FactCustomerProductBU dataset.

       - Requires authenticated user.
       - Returns unique BU values used in the dataset.
       - Directly returns list of BUResponse models.
       """
    return await FactCustomerProductBUService.get_distinct_bus(db)



@router.get("/bu/{bu_id}", response_model=ResponseModel,response_model_exclude_none=True)
async def get_bu_by_id(
        current_user: CurrentUser,
        bu_id: str ,
        db: AsyncSession = Depends(get_db)
):
    """
        Retrieve a single Business Unit by its ID.

        - Requires authenticated user.
        - Validates existence of BU.
        - Returns 404 if not found.
        - Converts ORM object to Pydantic model.
        - Handles and logs unexpected errors.
        """
    try:
        bu = await DimBUService.get_bu_by_id(db, bu_id)
        if not bu:
            return ResponseModel(status=404, message="BU not found", data=None)

        bu_model = DimBUBase.model_validate(bu)  # Pydantic v2 conversion
        return ResponseModel(status=200, message="Success", data=bu_model)

    except Exception as e:
        logger.error(f"Failed to fetch BU {bu_id}: {e}")
        return ResponseModel(status=500, message="Failed to fetch BU", data=None, error=str(e))


@router.post("/bu", response_model=ResponseModel,response_model_exclude_none=True)
async def create_bu(current_user: CurrentUser,bu: DimBUCreate = Body(...),  db: AsyncSession = Depends(get_db)):
    """
        Create a new Business Unit.

        - Requires authenticated user.
        - Accepts BU creation payload (DimBUCreate schema).
        - Delegates creation logic to service layer.
        - Returns created BU ID upon success.
        - Handles and logs unexpected errors.
        """
    try:
        new_bu = await DimBUService.create_bu(db, bu)

        if not new_bu:
            return ResponseModel(status=400, message="Failed to create BU")
        new_bu = DimBUBase.model_validate(new_bu)
        return ResponseModel(status=201, message="BU created successfully", data={"bu_id":new_bu.bu_id})
    except Exception as e:
        logger.error(f"Failed to create BU {bu.bu_id}: {e}")
        return ResponseModel(status=500, message="Failed to create BU", error=str(e))

@router.delete("/delete/{bu_id}", response_model=ResponseModel, response_model_exclude_none=True)
async def delete_bu(
    current_user: CurrentUser,
    bu_id: str = Path(..., description="The ID of the BU to delete"),
    db: AsyncSession = Depends(get_db)
):
    """
       Delete a Business Unit by ID.

       - Requires authenticated user.
       - Calls service layer to delete BU.
       - Prevents deletion if BU is referenced elsewhere.
       - Returns appropriate status messages.
       - Handles and logs unexpected errors.
       """
    try:
        success = await DimBUService.delete_bu(db, bu_id)
        if not success:
            return ResponseModel(
                status=400,
                message="Cannot delete BU. It may be referenced elsewhere.",
            )
        return ResponseModel(status=200, message="BU deleted successfully")
    except Exception as e:
        logger.error(f"Failed to delete BU {bu_id}: {e}")
        return ResponseModel(status=500, message="Failed to delete BU", error=str(e))

@router.get("/bu/by-division/{division_id}", response_model=ResponseModel, response_model_exclude_none=True)
async def get_bu_by_division(
    division_id: str,
    db: AsyncSession = Depends(get_db)
):
    """
    Retrieve all Business Units under a specific Division ID.

    - Requires authenticated user.
    - Validates existence of BUs for the given division.
    - Returns 404 if none found.
    - Converts ORM objects to Pydantic models.
    - Handles and logs unexpected errors.
    """
    try:
        bu_list = await DimBUService.get_bu_by_div(db, division_id)

        if not bu_list:
            return ResponseModel(status=404, message="No BUs found for this Division", data=None)

        # Convert each ORM object to Pydantic model
        bu_models = [DimBUBase.model_validate(bu) for bu in bu_list]

        return ResponseModel(status=200, message="Success", data=bu_models)

    except Exception as e:
        logger.error(f"Failed to fetch BUs for division {division_id}: {e}")
        return ResponseModel(status=500, message="Failed to fetch BUs", data=None, error=str(e))




 