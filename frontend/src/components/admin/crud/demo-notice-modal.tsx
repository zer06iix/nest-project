export function DemoNoticeModal({ onClose }: { onClose: () => void }) {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
      <div
        aria-hidden='true'
        className='absolute inset-0 bg-black/40 backdrop-blur-sm'
        onClick={onClose}
      />
      <div
        role='alertdialog'
        aria-modal='true'
        aria-labelledby='demo-notice-title'
        className='relative w-full max-w-sm rounded-lg border border-input bg-background p-6 text-center shadow-lg'
      >
        <h3
          id='demo-notice-title'
          className='text-lg font-bold'
        >
          این بخش نمایشی است
        </h3>
        <p className='mt-2 text-sm leading-7 text-muted-foreground'>
          در حالت نمایشی نمی‌توانید فروشگاه، محصول یا هیچ رکورد دیگری ایجاد، ویرایش یا حذف کنید.
        </p>
        <button
          type='button'
          onClick={onClose}
          className='mt-5 rounded-lg border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground'
        >
          متوجه شدم
        </button>
      </div>
    </div>
  )
}
